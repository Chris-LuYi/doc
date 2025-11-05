---
id: intro
title: React DaaS — MFE Governance
slug: /
---

Purpose

- Establish Host vs MFE responsibilities for React DaaS.
- Provide concrete checks and examples to audit child MFEs.
- Enable automated scoring with companion ruleset.

Key Principles

- MFEs are platform-agnostic; all capabilities via `athena-daas-sdk`.
- Host (React DaaS) orchestrates routes, containers, loading UX, and shared services.
- Package sharing: React/DLS from host; do not share `react-router`.
- Budgets: ≤ 100KB gzip per first view and per route chunk; total ≤ 300KB.
- Prefer `MemoryRouter`; if using `BrowserRouter`, honor host `basePath`.
- Dev environment: `rsbuild` preferred; use ESM; Vitest for tests.

Start Here

- Host vs MFE overview: overview/host-vs-mfe
- Responsibility matrix and SDK contract: governance/00-responsibility-matrix, governance/01-sdk-contract
- Package sharing & routing guidance: governance/02-package-sharing-bundling, governance/04-routing-navigation
- Examples to learn patterns: examples/sdk-usage/positive

