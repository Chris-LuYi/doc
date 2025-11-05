---
title: Code Quality & Types
---

Requirements

- TypeScript strict mode; bounded public API surface; no circular dependencies.
- ESM-first: set `"type":"module"`; avoid `require`/`module.exports` in app code.

Red Flags

- Ambient `any`; disabled ESLint/TS rules; CommonJS in `src/**`.

