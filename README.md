# divanchyshyn.com

The personal site and CV of Dmytro Ivanchyshyn. Astro, TypeScript and plain CSS, served as static files by Cloudflare.

All text lives in [`src/data/cv.ts`](src/data/cv.ts). The home page, the [CV page](https://divanchyshyn.com/cv/), the PDF and the link preview image are all made from it, so they always say the same thing.

## Develop

Needs the Node version in [`.nvmrc`](.nvmrc).

```sh
npm install
npx playwright install chromium   # once: the build and the browser tests use it
npm run dev
```

| Command            | What it does                                             |
| ------------------ | -------------------------------------------------------- |
| `npm run build`    | Builds `dist/`, then renders the PDF and the share image |
| `npm run preview`  | Serves the build                                         |
| `npm run format`   | Formats everything with Prettier                         |
| `npm run lint`     | ESLint                                                   |
| `npm run check`    | Types, including `.astro` files                          |
| `npm run test`     | Unit tests: date helpers and rules for the CV data       |
| `npm run test:e2e` | Browser tests against the build, at phone and desktop    |

## Deploy

Every pull request runs all checks and the Lighthouse budgets ([`ci.yml`](.github/workflows/ci.yml)). On `main` the same run continues to a deploy job, which waits for approval and then publishes the build that was tested.

### Settings outside the repository

- **Actions secrets:** `CLOUDFLARE_API_TOKEN` (may deploy Workers) and `CLOUDFLARE_ACCOUNT_ID`.
- **Environment `cloudflare-production`:** a required reviewer, and deployments from `main` only. Without the reviewer, every merge goes live at once.
- **Ruleset on `main`:** a pull request and the checks `Lint, check, test, build`, `Lighthouse budgets` and `Analyze JavaScript/TypeScript`.
- **Cloudflare:** the custom domain on the `portfolio` Worker, _Always Use HTTPS_, and a redirect from `www`.

## Licences

The typeface is [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), under the SIL Open Font License.
