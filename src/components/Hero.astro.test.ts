import { describe, expect, it } from 'vitest';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { profile } from '../data/cv';
import Hero from './Hero.astro';

describe('Hero section', () => {
  it('renders the language-independent positioning copy', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(Hero);

    expect(html).toContain(profile.role);
    expect(html).toContain(profile.heroLede);
    expect(html).not.toContain('.NET');
  });
});
