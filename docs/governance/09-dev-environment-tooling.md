---
title: Dev Environment & Tooling
---

Builder

- Prefer `rsbuild` (RSpack) for builds and dev server.
- Do not use `react-scripts` (CRA) — deprecated.

Testing

- Prefer Vitest for unit tests (faster than Jest). If Jest exists, provide a migration plan.

Linting

- Enforce platform API bans, import order, and styled-components hygiene.

Module Federation

- Do not share `react-router`; share React/DLS via host; prevent duplicate majors in CI.

