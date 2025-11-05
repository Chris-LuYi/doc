---
title: Remediation Guide
---

Common fixes

- Replace direct platform APIs with `sdk.*`.
- Remove root routers/containers; export pages and intents; let Host orchestrate.
- Unshare legacy libs; ensure `react-router` is not shared.
- Adopt host theming and DLS; remove duplicate providers.
- Switch to `rsbuild`; migrate to ESM; adopt Vitest.

