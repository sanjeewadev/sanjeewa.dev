# Repository audit — Chat 1 (2026-12-28)

Baseline dev: `ff9a9eac71f4881eff300b8e11fb805b598c9e08`. Main: `efac662bbec44f82d3fbe49dd10c9d0d8afa8c0d`. Inventory: 91 tracked files, 49 under src, 21 CSS files, 26 public assets (~2.15 MB), including 5 zero-byte images. This is a source/reference audit, not a finished browser audit.

## Keep or adapt

- `package.json`, `package-lock.json`, `next.config.mjs`, ESLint/JS config, .gitignore and CI workflow: retain the stack and simplify config only when justified. Current lock: Next 16.4.5, React/React DOM 19.3.0, ESLint 9.39.5, eslint-config-next 16.4.5. CI uses Node 22.
- `src/app/layout.js`, `page.js`, `globals.css`, `not-found.js`, `robots.js`, `sitemap.js`: adapt to one-page architecture and technical routes.
- `src/components/Nav.js`, `Footer.js` and corresponding CSS: simplify; keep working keyboard/focus behavior.
- Personal prologue, intro, work, studio, beyond and invitation styles: reuse useful design work, replace with smaller readable structure. Fold needed content into the new seven sections; remove obsolete styles only after migration.
- Keep the genuine portrait in `public/assets/me/`, project covers in `public/assets/Project/`, useful nonempty case-study screenshots in both case-study asset folders, and studio wordmark in `public/assets/brand/`. Review relevance, permissions and references before renaming or deleting. Keep favicon/manifest if still used.
- Preserve existing client project facts and useful content from case-study pages before retiring routes.

## Retire or replace (Chat 7 after new sections exist)

| Files/group | Proposed action |
| --- | --- |
| `src/app/contact/`, `industries/`, `templates/`, `website-management/`, `coming-soon/` | Retire old commercial pages; map old URLs to relevant confirmed destinations. |
| `src/app/elinapix-case-study/`, `dj-christerna-case-study/` | Migrate selected real content into inline project details; redirect old paths to corresponding work anchors. |
| `ContactInteractions.js`, `FaqInteractions.js`, `HomeInteractions.js`, `CertificateCredential.js`, `components/management/`, `components/templates/` | Remove when no longer referenced; the certificate placeholder is not evidence of an actual credential. |
| `ScrollReveal.js` | Retain only if necessary; prefer readable content without animation or hydration. |
| `src/data/industries.js`, `inquiries.js`, `siteFaq.js`, `templates.js`, `websitePackages.js` | Retire after route, component, sitemap and test references are migrated. |
| `scripts/check-site.mjs` | Replace commercial checks with useful one-page content/route/asset consistency checks. Do not remove testing coverage without replacement. |
| `src/styles/home.css`, `home-journey.css`, commercial/case-study styles and unused legacy tokens | Verify usage and delete or simplify after consumers are gone. |
| `public/assets/hero/` | Two old hero images have no literal source reference; the premium-studio image is still referenced by commercial routes. Retire only after migration and dynamic-reference check. |
| `public/assets/certificate/software-engineering-diploma-placeholder.svg` | Remove when unused; supply authentic proof only if owner wants it. |
| `public/assets/djchristerna-case-study/{1,2,3,4}.png` | All four are zero-byte and no literal source references were found. Delete during cleanup. |
| `public/og-image.png` | Zero-byte, referenced by multiple legacy pages. Replace with valid approved social image or remove references; never leave broken metadata. |

## Migration constraints

The existing /templates redirect points to /industries. Sitemap lists legacy commercial and case-study routes. The old homepage and footer still point to /contact; update all internal consumers before deletion. Plan redirects for /contact, /industries and its known slugs, /templates, /website-management, /coming-soon and both case studies. Use relevant root anchors or verified studio URLs, not invented destinations. Validate query handling and prevent redirect loops. Technical endpoints and 404 remain. Keep sitemap aligned with active indexable content during migration, then complete final SEO in Chat 8.

## Baseline checks and risks

- Exact baseline CI run 94 (2026-12-22): install, lint and production build all successful. Run link is in status.md. Earlier cache-component prerender failure involving runtime date was fixed in previous work; validate any future changes.
- Local baseline existing data regression script passed 11/11; module-format warning only. It currently tests commercial behavior rather than the future portfolio.
- Fresh `npm audit --package-lock-only --json` against the exact baseline lockfile confirmed 8 vulnerable package entries (7 moderate, 1 critical). Critical entry: transitive cross-spawn 7.0.6; moderate entries: nested minimatch 10.2.6 and six associated TypeScript ESLint packages. These are dev-only lockfile entries, not evidence of a production runtime exploit. Audit reports fixes available. Seek approval for targeted dependency remediation, re-audit and retest by Chat 8; do not run blind force upgrades.
- External Google font loading includes multiple families; simplify and test fallback, accessibility and performance. Existing real portrait is ~235 KB; optimize as needed. OG image and dead assets require attention.
- Fresh local build and browser/device tests not performed in Chat 1; CI verifies the baseline build only. Validate with actual screenshots and mobile/keyboard tests in the implementation phases.
- No public résumé asset is currently tracked. J.GLOW/SmartONE/FixMate screenshots are not in the current asset inventory; use owner-approved files later or truthful text-only entries. No dummy links, credentials or fabricated case study metrics.

All deletions are deferred until their planned migration phase. Chat 1 changes documentation only.
