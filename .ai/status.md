# Current status — 2026-12-22

Chat 1: repository foundation. Existing dev and main both start at efac662bbec44f82d3fbe49dd10c9d0d8afa8c0d; deploy remains separate. Existing website preserved in Git history and main. Documentation only; no design, route, dependency or configuration changes.

Existing CI runs npm ci, lint and build on dev pushes and main pull requests using Node 22. Legacy scripts/check-site.mjs covers commercial data and enquiry behavior; revisit when retiring those features.

Next: Chat 2, global visual identity (discussion and approval before implementation). Reference: https://www.fdeux.re/services — book-like editorial feel, not a copy. Advanced animations deferred. Clever Fennec repository parked and out of scope.
