---
title: Package Sharing & Bundling
---

Policy

- Shared from Host: `react`, `react-dom`, `webstudio/dls` (latest approved).
- Not shared: `react-router` — each MFE owns its version to avoid coupling host router.
- Router usage: prefer `MemoryRouter`; if `BrowserRouter` is required, use host-provided `basePath`.

Budgets

- First visible view ≤ 100KB gzip; each route/overlay chunk ≤ 100KB gzip.
- Total MFE code ≤ 300KB gzip; ≤ 5 requests per route/overlay.
- Lazy-load every subpage/overlay; coalesce vendor/runtime; avoid duplicate majors.

Red Flags

- Bundling React/DLS; sharing `react-router`; oversized entry; missing code-splitting.

