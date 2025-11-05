---
title: Auto-check Prompts
---

SDK & Platform APIs

- Ensure `athena-daas-sdk` is imported in app code.
- Flag occurrences of: `localStorage|sessionStorage|document.cookie|navigator.clipboard|navigator.share|Notification|navigator.geolocation|window.open|window.history|location.assign`.

Router

- Forbid root `<BrowserRouter|HashRouter|Router>` unless using host `basePath`.
- Require `MemoryRouter` for internal routing.
- Ensure `react-router` is NOT in the share scope.

Bundling

- Parse federation config for `shared`; React/DLS must be shared, `react-router` must not.
- Enforce sizes: first view and per-route ≤ 100KB gzip; total ≤ 300KB; ≤ 5 requests/route.

HTTP/Auth

- Flag `axios.create` or `fetch(` with `Authorization` header; require `sdk.http`/`sdk.auth`.

Structure

- Enforce `src/features/<page>/{components,api,hooks,utils}`; shared under `src/shared/*`.

Styling

- Limit styled wrappers; flag multiple `ThemeProvider`; detect hardcoded hex colors; encourage `data-*` attrs for stateful styling.

Dev Env

- Require `rsbuild` in scripts; ban `react-scripts`.
- Require ESM (`"type":"module"`); flag `require(` in `src/**`.
- Prefer Vitest; if Jest exists, require migration plan.

