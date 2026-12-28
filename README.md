# sanjeewa.dev — v1.0.0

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
npm audit --audit-level=high
npm run lint
npm test
npm run build
npm run test:routes
```

The checks cover portfolio content, retained assets, canonical and social metadata, basic response headers, legacy redirects, the sitemap and 404 responses. The route check starts and stops a local production server after the build.

The only content page is `/`. Former commercial and case-study URLs redirect to relevant sections; unknown URLs return 404.

## Design and assets

The original portrait and project previews are WebP; detail screenshots retain their full resolution. Inter is self-hosted as a Latin variable WOFF2 in `src/app/fonts/` (SIL Open Font License included). The 1200×630 `public/og-image.jpg` uses the existing portrait. Motion is CSS and one small intersection observer, with no animation library and a reduced-motion fallback.

## Development workflow

Work on `dev`. The approved roadmap, project rules and current progress are in [.ai/](.ai/). Only promote a reviewed, passing commit to `main` with owner approval. Production is hosted on Netlify; keep its build settings unchanged. Confirm the deployed home, project anchors, metadata, old-route redirects and 404 after publishing.

## Releases

Version numbers are maintained in `package.json` and `package-lock.json`. Tag the exact released commit (for example `v1.0.0`) and publish GitHub release notes. The original commercial site remains available in Git history for rollback. Do not force-push either branch.
