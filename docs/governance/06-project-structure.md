---
title: Project Structure
---

Feature-first layout

- Colocate `api`, `components`, `hooks`, `utils`, and `routes` per page/feature.
- Only truly shared items live under `src/shared/*` and light `src/utils/*`.

Suggested structure

```
src/
  app/{providers,config}
  features/
    account/
      api/
      components/
      hooks/
      routes.tsx
      utils/
    checkout/
      ...
  shared/{components,hooks,utils}
  index.tsx
```

Red Flags

- Giant `src/components` dumping ground; cross-feature imports without `src/shared`; cyclic dependencies.

