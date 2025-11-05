---
title: Testing Strategy
---

Unit & Integration

- Vitest + React Testing Library; mock `athena-daas-sdk` adapters.
- Integrations mount MFE with host stubs.

E2E

- Playwright flows should use deeplinks and host containers; avoid direct BrowserRouter paths.

Red Flags

- Missing SDK mocks; slow, Jest-only suites without justification.

