---
title: Performance & Security
---

Performance

- Enforce budgets: first view ≤ 100KB gzip; per-route ≤ 100KB; total ≤ 300KB; ≤ 5 requests per route.
- Split by page/overlay; use prefetch hints via SDK.

Security

- Align CSP with host; use SDK-only auth/session/http; no local token storage.

Red Flags

- Oversized entry chunks; blocking imports; custom token caches; `localStorage` tokens.

