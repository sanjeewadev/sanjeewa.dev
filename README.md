# sanjeewa.dev

Personal portfolio of Sanjeewa Vipula Kumara. A single-page portfolio, separate from Clever Fennec Studio.

## Stack

Next.js App Router, React, JavaScript and traditional CSS. Node.js 22 is used in CI.

## Local development

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm test
npm run build
npm run test:routes
```

The checks cover portfolio content, retained assets, legacy redirects, the sitemap and 404 responses. The route check starts and stops a local production server after the build.

The only content page is `/`. Former commercial and case-study URLs redirect to relevant sections; unknown URLs return 404.

## Development workflow

Work on dev. The approved roadmap, project rules and current progress are in [.ai/](.ai/). Main and production remain unchanged until the owner explicitly approves release.
