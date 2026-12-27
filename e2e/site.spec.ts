import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['/', '/cv/', '/does-not-exist'];

test.describe('every page', () => {
  for (const path of pages) {
    for (const colorScheme of ['light', 'dark'] as const) {
      test(`${path} has no accessibility violations in ${colorScheme}`, async ({ page }) => {
        await page.emulateMedia({ colorScheme });
        await page.goto(path);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations).toEqual([]);
      });
    }

    test(`${path} respects its content security policy`, async ({ page }) => {
      const problems: string[] = [];
      page.on('pageerror', (error) => problems.push(error.message));
      page.on('console', (message) => {
        if (/content security policy/i.test(message.text())) problems.push(message.text());
      });
      await page.goto(path);
      await expect(page.locator('meta[http-equiv="content-security-policy"]')).toHaveCount(1);
      // The toggle only appears when its script was allowed to run.
      await expect(page.getByRole('button', { name: /switch to/i })).toBeVisible();
      expect(problems).toEqual([]);
    });

    test(`${path} does not scroll sideways on a narrow phone`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBe(0);
    });
  }

  test('links only to pages, files and sections that exist', async ({ page, request }) => {
    const paths = new Set<string>();
    const attributes = (selector: string) =>
      page
        .locator(selector)
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')!));

    for (const path of pages) {
      await page.goto(path);
      for (const hash of await attributes('a[href^="#"]')) {
        await expect(page.locator(hash), `${hash} on ${path}`).toHaveCount(1);
      }
      for (const href of await attributes('[href^="/"]')) paths.add(href);
    }

    for (const path of paths) {
      const [pathname, section] = path.split('#');
      expect((await request.get(pathname)).status(), path).toBe(200);
      if (section) {
        await page.goto(pathname);
        await expect(page.locator(`#${section}`), path).toHaveCount(1);
      }
    }
  });
});

test.describe('navigation', () => {
  test('leads from any page to a section of the home page', async ({ page }) => {
    for (const path of pages) {
      await page.goto(path);
      await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click();
      await expect(page).toHaveURL('/#projects');
      await expect(page.getByRole('heading', { name: 'Projects' })).toBeInViewport();
    }
  });

  test('stays in reach after scrolling down', async ({ page }) => {
    await page.goto('/');
    await page.locator('#contact').scrollIntoViewIfNeeded();
    await expect(
      page.getByRole('navigation').getByRole('link', { name: 'Experience' }),
    ).toBeInViewport();
  });
});

test.describe('theme', () => {
  const background = 'rgb(255, 255, 255)';

  test('follows the system, also without JavaScript', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'light' });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('body')).toHaveCSS('background-color', background);
    await expect(page.locator('[data-theme-toggle]')).toBeHidden();
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('body')).not.toHaveCSS('background-color', background);
    await context.close();
  });

  test('keeps the choice of the visitor until they switch back', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await page.getByRole('button', { name: 'Switch to dark theme' }).click();
    await page.goto('/cv/');
    await expect(page.locator('body')).not.toHaveCSS('background-color', background);

    await page.getByRole('button', { name: 'Switch to light theme' }).click();
    await expect(page.locator('body')).toHaveCSS('background-color', background);
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();
  });
});

test.describe('search engines and link previews', () => {
  test('the home page is indexable and describes a person', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://divanchyshyn.com/',
    );
    const data = await page.locator('script[type="application/ld+json"]').textContent();
    expect(JSON.parse(data!)).toMatchObject({
      '@type': 'ProfilePage',
      mainEntity: { '@type': 'Person' },
    });
  });

  test('the 404 page is not indexed', async ({ page }) => {
    const response = await page.goto('/does-not-exist');
    expect(response!.status()).toBe(404);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  });
});

test('the build contains the PDF and the share image', async ({ page, request }) => {
  await page.goto('/cv/');
  const href = await page.getByRole('link', { name: 'Download as PDF' }).getAttribute('href');
  const pdf = await (await request.get(href!)).body();
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-');
  const pageCount = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
  expect(pageCount, 'the CV fits on two pages').toBe(2);

  const image = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await request.get(new URL(image!).pathname)).headers()['content-type']).toBe('image/png');
});
