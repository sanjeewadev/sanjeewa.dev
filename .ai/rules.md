# Working rules

- Work directly on dev only; never change main, merge, publish a release or deploy without explicit owner approval. Never force-push or overwrite concurrent changes.
- Owner selected GPT-6.2 Sol Medium for the nine-chat portfolio redesign. The prior Instant preference and 19-chat split are superseded.
- At the start of each task, read .ai/project.md, .ai/roadmap.md, .ai/rules.md, .ai/status.md, .ai/state.yaml and relevant design/audit notes. Keep the plan and status/state synchronized after each phase.
- Keep changes scoped. Confirm visual direction using the owner's references before implementation; do not clone reference sites. Prefer a simple, native, accessible solution. Avoid unnecessary abstractions, unused imports, duplicate CSS, decorative copy and extra dependencies.
- Keep existing Next.js App Router, JavaScript and CSS. The owner previously waived the generated AGENTS.md documentation prerequisite; leave that file alone unless requested. Read version-specific documentation when available.
- Use factual copy and real assets. No invented employers, clients, credentials, testimonials, outcomes or experiences. Distinguish practical experience from familiarity. Redact secrets and sensitive client data; confirm permission for non-public client materials.
- Preserve useful and unrelated functionality until planned migration. At cleanup, check direct/dynamic references, metadata, manifests, CSS, tests, route consumers and URLs before deleting; migrate required links and redirects together. Never remove source or assets from another repository.
- Run lint, production build and relevant regression, responsive and accessibility checks. Check exact-commit CI and report unrun or failing checks honestly. Do not treat successful CI as proof of runtime/browser correctness.
- No stack, dependency, hosting or deployment changes without a justified and approved need. Unresolved security issues, broken links or missing critical checks block launch.
- Use descriptive commits and maintain human-readable code and documentation; avoid generated clutter. Verify remote dev head and unchanged main after writes.
