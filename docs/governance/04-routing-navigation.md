---
title: Routing & Navigation
---

Guidance

- Export pages and route definitions; Host composes final routing.
- Default to `MemoryRouter` for internal navigation within an MFE.
- If `BrowserRouter` is used, it MUST use the Host-provided `basePath`/`basename`.

Red Flags

- Root-level `<BrowserRouter|HashRouter|Router>` in MFE entry; custom overlay managers; cross-app `<Link>`.

Examples: examples/router/positive and examples/router/negative

