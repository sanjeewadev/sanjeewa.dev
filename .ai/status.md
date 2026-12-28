# Current status — 2026-12-28

## One-page redesign: Chat 1 complete

Approved nine-chat plan replaces the prior 19-chat homepage/multi-page plan. Scope: single-page personal portfolio, broad software/technical knowledge, authentic work, education and studio link. No sales pages/contact form in final site.

Audited the complete tracked file inventory and text source on the dev baseline `ff9a9eac71f4881eff300b8e11fb805b598c9e08`. Main baseline: `efac662bbec44f82d3fbe49dd10c9d0d8afa8c0d`.

- Existing exact-commit GitHub Actions run 94 passed dependency install, lint and production build: https://github.com/sanjeewadev/sanjeewa.dev/actions/runs/51097285129
- Existing `scripts/check-site.mjs`: all 11 checks passed on a local snapshot of the baseline data/script. Node emitted a module-type warning; no test failed.
- Fresh `npm audit --package-lock-only --json` on the exact baseline lockfile confirmed 8 vulnerable package entries (7 moderate, 1 critical), all in the development/linting dependency chain. Fixes are reported available; remediation and re-audit remain a launch blocker. No dependency changes made.
- Runtime, responsive, keyboard and accessibility verification remains pending. No fresh local production build claimed; exact baseline CI is the build evidence.
- Audit inventory and cleanup strategy: .ai/repository-audit.md.
- Website source, assets, dependencies, CI and deployment configuration unchanged in Chat 1.

## Previous work retained

The existing editorial homepage, header/footer, portrait, project images, case studies and studio assets remain intact. The earlier status and design history remain available in Git at the baseline commit. The former standalone-page plan is no longer active.

## Chat 2 — global design system and foundation complete

Reviewed all five provided editorial references and implemented the warm neutral palette, Inter personal typography, responsive container and section spacing, shared typography tokens, simplified non-sticky header and matching personal section styles. Replaced numbered duplicate desktop/mobile links and client-side menu state with one native wrapping navigation. About and Work are real anchors; Knowledge/Journey wait for content. Added skip link and focusable content target across routes. Kept legacy routes, content, assets, dependencies, CI, deployment config and legacy font support intact. Final hero, projects, knowledge and footer content are intentionally deferred to their own chats.

Verification on the exact Chat 1 dev snapshot with Chat 2 changes:
- Local npm ci, lint, production build and all 11 existing regression checks passed; pre-existing module-type warning remains.
- Built HTML audit passed for shared semantic main/skip target and homepage anchor destinations. Text, muted and accent colors on paper meet 4.5:1 contrast (15.07, 5.64, 5.91 respectively).
- Production server HTTP smoke checks passed for homepage, 7 legacy content routes, robots/sitemap and /templates redirect.
- Browser layout/keyboard interaction at real desktop/mobile widths could not be verified: local Chromium executable is missing. Source supports wrapping, focus and reduced motion; visual review and actual interactive checks remain pending.
- Dependency audit from Chat 1 still requires remediation; no package changes. No launch authorized.

## Chat 3 — Hero and About Me complete

Replaced the numbered prologue and previous introduction with two small server components, Hero and About, and their scoped styles. The hero uses the unchanged original 2268 × 3024 portrait in natural color, full name, Software Developer · Sri Lanka, a short statement, and native links to Work, GitHub and LinkedIn. The About section uses facts from the owner's CVs: Higher Diploma in Software Engineering (2025, ICBT Campus / Cardiff Metropolitan University), independent client and retail software work, practical development/delivery/support. No invented company employment or achievements. Existing approved professional profile URLs reused; no PDF résumé tracked, so no résumé link. Updated homepage title/description and Person job title for consistency. Final SEO deferred to Chat 8.

Removed the two replaced, unreferenced prologue/introduction style files. Other page sections, assets, legacy routes, dependencies and deployment config remain unchanged.

Verification on Chat 2 dev snapshot with Chat 3 changes:
- Local lint, production build and all 11 existing regression checks passed; existing module-type warning remains.
- Temporary external-to-repo headless Chromium runtime enabled actual browser tests: 320, 375, 768, 1024, 1440 and 1920px widths showed no horizontal overflow. Portrait rendered, headings/links visible, 44px hero link targets, reduced motion, keyboard skip and in-page navigation passed; no page errors.
- Reviewed Hero and About screenshots at 375px and 1440px. About and navigation also work without JavaScript. Production smoke checks for legacy pages, sitemap/robots and templates redirect passed.
- No dependency changes, security findings from Chat 1 still open. Owner visual review and final end-to-end accessibility/launch checks remain pending.

## Chat 4 — Selected Work complete

Replaced the old two-card work section with a responsive project list on the homepage and native inline expandable details. Added five factual projects: J.GLOW Makeup, SmartONE, ElinaPix, DJ Christerna and FixMate. Each distinguishes client, independent or academic work and describes actual contributions. The existing ElinaPix and DJ Christerna previews, screenshots and published client quotes are reused; the other three projects are text-only until the owner supplies approved public screenshots. No private checkout/admin images, artificial metrics, invented screenshots or fabricated employment. Links to the three existing client websites are included; live external site availability has not been tested in this phase.

Project data lives in src/data/projects.js; Projects.js renders the full section with scoped projects.css. Removed the replaced personal-work.css after checking references. No new assets, dependencies or client-side interaction scripts. Legacy case-study routes and other content remain until Chat 7.

Verification on the exact Chat 3 dev snapshot with Chat 4 changes:
- Local lint, production build and 14 regression checks passed (11 existing and 3 new project checks); existing module-type warning remains.
- Chromium tests at 320, 375, 768, 1024, 1440 and 1920px passed for rendering, image dimensions and loading, collapsed/expanded layout without horizontal overflow, 44px summary targets and keyboard Enter/Space toggling. No page errors.
- Reviewed collapsed and expanded screenshots at 375 and 1440px. Native details and the project website link also work with JavaScript disabled.
- 11 production smoke checks passed, including legacy routes, sitemap/robots and templates redirect.
- Dependency findings remain open for Chat 8 and owner visual review remains pending. No launch authorized.

## Chat 5 — Knowledge and capabilities complete

Added the Knowledge section after Selected Work, with six concise disciplines: software and web development, databases and business systems, cloud and infrastructure, software delivery and testing, business and project analysis, and IT and technical support. Content is grounded in the owner's CVs and client/independent work. Practical experience is separated from familiarity with MongoDB and Supabase, foundational Linux/AWS knowledge, basic CI/CD and studied project/business analysis concepts. No invented certifications, employment, skill ratings or new screenshots.

The section uses capabilities.js, a simple server-rendered Knowledge component, and scoped knowledge.css. Two-column editorial layout on wider screens, one column at 800px and below. No new client scripts, assets or dependencies. Added the real Knowledge anchor to the existing shared navigation; Journey is deferred to Chat 6. Other content and legacy routes remain unchanged.

Verification on the exact Chat 4 dev snapshot with Chat 5 changes:
- Chat 4 exact-commit Next.js CI subsequently passed.
- Local lint, production build and all 15 regression checks passed (14 existing and one new disciplines check); pre-existing module-type warning remains.
- Chromium checks at 320, 375, 768, 1024, 1440 and 1920px passed: all six disciplines, heading hierarchy, two-column/stacked layout, responsive navigation, keyboard activation of Knowledge, 44px navigation target and no horizontal overflow or page errors. Reviewed 375px and 1440px screenshots.
- Knowledge navigation from a legacy route and all six areas work with JavaScript disabled. 13 production HTTP smoke checks passed, including legacy pages, robots/sitemap and templates redirect.
- No dependency changes; earlier security findings remain for Chat 8. Owner visual and final accessibility review remain pending. No launch authorized.

## Chat 6 — Journey, studio and footer complete

Completed the six-section personal homepage and shared footer. Journey presents ongoing independent software development, Higher Diploma in Software Engineering (November 2025, Cardiff Metropolitan University at ICBT Campus), AWS Cloud Quest: Cloud Practitioner (May 2026, 12 hours of training) and completed Salesforce Trailhead business analysis training. No invented work dates, employers, professional certifications or certificate images. The career and training statements come from the owner's CVs; the Salesforce completion date was not supplied.

Added Journey.js, journey.js data and journey.css, a compact text-only Studio component with the existing cleverfennec.com link, and the real Journey navigation anchor. The footer now contains the CV's professional email, GitHub and LinkedIn links, location, copyright and a native back-to-top link. Footer id contact is available for planned legacy route migration. The homepage no longer contains the transitional Beyond/Invitation sections, a contact-form link, decorative chapter numbers or a large studio branding panel. Removed their three obsolete stylesheet files after confirming no remaining references. The old studio wordmark and other assets are still tracked for the Chat 7 dependency audit. Legacy routes, their contact forms/links, sitemap, dependencies and deployment configuration remain unchanged for planned migration.

Verification on the exact Chat 5 dev snapshot with Chat 6 changes:
- Chat 5 exact-commit Next.js CI subsequently passed.
- Local lint, production build and all 16 regression checks passed (15 existing plus one journey check); pre-existing module-type warning remains.
- Chromium checks at 320, 375, 768, 1024, 1440 and 1920px passed: all six homepage sections, four journey entries, four navigation anchors, direct email/profile/studio links, 44px nav/footer/studio targets, keyboard anchor and back-to-top activation, no page errors or horizontal overflow. Reviewed 375px and 1440px screenshots; refined small-screen footer and rechecked all widths.
- Journey, studio and contact links work without JavaScript; verified navigation from the legacy contact page and 13 local production HTTP smoke checks. External website availability and email delivery were not tested.
- No dependency changes or deployment. Earlier security findings remain for Chat 8. No résumé PDF or new credential evidence supplied; owner visual review and final end-to-end accessibility/launch checks remain pending.

## Chat 7 — Codebase cleanup and route migration complete

Audited all 101 tracked files on the exact Chat 6 dev snapshot. Removed 48 obsolete files: 8 old route implementations, 8 legacy components, 5 commercial data modules, 10 unused style files and 17 unreferenced/empty public files. Kept every asset referenced by the portfolio (seven original WebP images, favicon and manifest), including the existing portrait, covers and inline screenshots. Original removed files remain in Git history. The old commercial contact form, template/industry pages, sales/CMS pages and standalone case studies are no longer content pages.

Added ten explicit permanent 308 redirects in next.config.mjs: contact to #contact; industries and its three known slugs, templates and website-management to #studio; coming-soon to /; each old case study to its exact project anchor. Unrecognized paths (including unknown industry slugs) still return 404. Old query values remain on the same local origin but are not consumed by the homepage. Sitemap now contains only the homepage; no references to the empty old social image remain. Replaced animated commercial 404 with a simple native-link 404 matching the editorial design, removed obsolete global CSS tokens/utilities/reveal scripts, removed Manrope and Instrument Serif font requests, and aligned manifest colors with the portfolio. Kept the existing favicon, stack and dependency lockfile.

The retained five portfolio content checks remain; replaced eleven obsolete commercial checks with asset inventory and redirect configuration checks, and added a production route test script that starts and stops its own local Next server. Added npm test and npm run test:routes and wired both into CI, with README instructions updated. Update the asset inventory check when adding a legitimate new public asset (e.g. the social image in Chat 8). No new dependency.

Result: 101 → 54 tracked files (48 removed, one test script added); 58 → 27 source files; public files 26 → 9; public-file payload 2,145,198 → 966,248 bytes (~55% smaller). The homepage, shared components, project text and approved project/portrait imagery remain intact.

Verification on the exact Chat 6 dev snapshot with Chat 7 changes:
- Chat 6 exact-commit CI passed.
- Local lint, 7 site regression checks, production build, and all built-server route checks passed. The build exposes only /, /_not-found, /robots.txt and /sitemap.xml as app routes. Ten redirects, local query retention, sitemap/robots, favicon/manifest/project asset responses and unknown-page 404s passed. Existing Node module-type warning remains.
- Actual Chromium validation at 320, 375, 768, 1024, 1440, 1920px passed: six sections, four navigation anchors, skip link, five native details and image dimensions/loading, no page errors or overflow, 404 return link. Browser redirects to both exact project anchors, studio and contact (including old query and fragment) passed; redirects, expansion and 404 work without JavaScript. Reviewed hero/404 screenshots at 375 and 1440px.
- No live external destination, email delivery or final SEO/performance audit performed in this phase. Pre-existing dependency findings and final social image remain for Chat 8. Owner visual/release approval remains pending. No production deployment authorized.

## Chats 8–9 — Motion, SEO, performance, accessibility and security

The owner reviewed the Chat 7 localhost preview and requested calm animations plus a version 1 release plan. Chat 8 was not present on remote dev; this commit includes its motion work and Chat 9 as authorized. Existing content, architecture, responsive layout and original design remain intact. Added a tiny intersection observer and CSS for short entrance/reveal and native details transitions (where supported); content is never hidden pending JavaScript, and reduced-motion browsers receive no animations. Disabled the Next developer indicator. No animation library or new runtime dependency.

Self-hosted the Latin Inter variable WOFF2 from @fontsource-variable/inter 6.0.1 with its OFL license; no third-party font requests. Optimized the original portrait (2268×3024 to 960×1280) and both project covers (2048×1534 to 768×575), preserving full-size detail screenshots. Those three assets decreased from 441,640 to 188,350 bytes (~57%); added a 1200×630 social JPEG (61,798 bytes) composed from the genuine portrait and brand typography. Updated canonical/Open Graph/Twitter and Person metadata, and basic response security headers. The existing sitemap, robots, redirect destinations, and 404 behavior are preserved. Added production route assertions for metadata, social assets and response headers.

Fresh npm audit reported 8 entries (7 moderate, 1 critical) in development tooling. Standard `npm audit fix --package-lock-only --ignore-scripts` updated only the affected transitive development packages and their dependencies. No direct dependency or framework changes. Fresh full audit returned zero findings; clean npm ci succeeded. CI now audits high/critical vulnerabilities before lint/build. Explicit ESM package type removes the previous Node warning.

Verification: lint, seven content/asset checks, production build and built-server route checks passed. Chromium 158 passed responsive checks at 320/375/768/1024/1440/1920 widths, keyboard skip/details, decoded image dimensions, no overflow or page errors, native details and redirect without JS, reduced motion and actual scroll reveal, and local fonts with no third-party requests. Axe WCAG 2.0/2.1 A/AA reported zero violations at 375 and 1440, with project details open; reviewed screenshots at both widths. Lighthouse 13.9.1 local production build: mobile 99 performance/100 accessibility/100 best practices/100 SEO; desktop 100 across those four. LCP 2.2s mobile and 0.5s desktop, CLS 0 both (lab results, not field data). Lighthouse still notes potential image-delivery savings and dependency-chain opportunities. No complete manual accessibility certification implied. External destination checks were limited by access (some cannot be verified with the web tool); owner should confirm every external link in a normal browser and login-free production preview before release. Email delivery, real device testing and live production security/headers remain unverified. No release tag, main change, or deployment.

## Chat 10 — Version 1.0.0 release candidate

The owner approved proceeding with Chat 10 after the final visual preview and motion/production-polish phase. No design, content, framework or runtime dependency changes are included in this release-preparation commit. All 59 files of the Chat 9 exact dev snapshot were matched by Git blob SHA. GitHub Next.js CI run 102 passed for `f14c265afaa8db3c81e1b17a136324f90b696e94` (https://github.com/sanjeewadev/sanjeewa.dev/actions/runs/52246383177). The existing main commit before promotion is `efac662bbec44f82d3fbe49dd10c9d0d8afa8c0d`; dev is 21 commits ahead with no divergence. The live site still shows the retired commercial homepage and identifies Netlify as host.

External destination check: J.GLOW Makeup and Clever Fennec Studio loaded directly in a browser, ElinaPix and DJ Christerna returned their current public pages, and the GitHub profile resolved. LinkedIn redirects signed-out visitors to its authentication wall; profile contents could not be confirmed without signing in. The address matches the owner's CV and existing live website. Kept the link. Mailto is present and correct; no unsolicited test email was sent. These checks establish no known broken destination, not a guarantee of uptime. Real-device testing is not a substitute for the previous responsive browser test.

Release preparation: set manifest and lockfile version to 1.0.0 with no dependency upgrades, tidy release documentation, and enable CI on main as well as dev. Exact local 1.0.0 candidate lint, seven content checks, production build, route/metadata checks and npm audit (zero vulnerabilities) passed. Chromium passed six viewport widths (320–1920px), keyboard and native details, no-JS redirect and reduced motion; axe reported zero violations at 375 and 1440px. Exact remote candidate CI is required before advancing main. Keep main/dev history and the pre-release main commit intact. Do not claim that Netlify published the new site until its live content is confirmed; publish the release/tag at the actual released commit. The recorded approval authorizes this release only.

## Next

Promote the validated 1.0.0 commit to main, publish GitHub release/tag and verify the public Netlify deployment. Any unverified step remains outstanding and must be reported separately.
