---
title: Host-driven Orchestration & Deeplinks
---

Principles

- MFEs emit intents; Host chooses presentation (route/overlay/modal/drawer) and loading UX.
- Deeplink via SDK:

```ts
sdk.deeplink.open(
  { key: 'APPLY_PAGE', params: { /* ... */ } },
  { container: 'route', keepAlive: false, prefetch: true, replace: false }
);
```

Red Flags

- Enforcing containers in MFE; direct history/location manipulation; global spinners.

