---
title: Dev Env — Positive
---

Use rsbuild, ESM, and Vitest

```json title="package.json"
{
  "type": "module",
  "scripts": {
    "dev": "rsbuild dev",
    "build": "rsbuild build",
    "test": "vitest"
  },
  "devDependencies": {
    "@rsbuild/core": "^1.0.0",
    "vitest": "^2.0.0"
  }
}
```

