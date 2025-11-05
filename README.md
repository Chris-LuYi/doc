React DaaS MFE Governance Docs

- Docs site powered by Docusaurus.
- Content: Host vs MFE standards, checks, examples, and ruleset for audits.

Quickstart

- Prerequisites: Node 18+.
- Install: `npm i` or `pnpm i` or `yarn`.
- Dev server: `npm run start` (opens on http://localhost:3000).
- Build static site: `npm run build` then `npm run serve`.

Publishing

- Configure `url`, `baseUrl`, `organizationName`, and `projectName` in `docusaurus.config.ts` for your hosting (e.g., GitHub Pages or internal).

Structure

- `docs/` — standards and guides organized by topic.
- `docs/examples/` — positive/negative code examples for the AI agent.
- `rules/ruleset.json` — auto-check patterns for audits.
- `sidebars.ts` — navigation.
- `static/` — images and assets.

