---
title: Naming Conventions
---

Components & Files

- Components: PascalCase filenames, e.g., `AvatarCard.tsx`; one primary component per file.
- Hooks: `useX.ts` (camelCase after `use`).
- Utilities: `verbNoun.ts`.
- Tests: `*.spec.tsx` co-located; mocks in `__mocks__`.
- Redux/Zustand slices: `<feature>Slice.ts`.
- Constants: `SNAKE_CASE`.
- Routes: `<Page>Route.tsx`; deeplink keys: `SCREAMING_SNAKE_CASE`.

Red Flags

- Ambiguous names; inconsistent casing; index-only re-exports without reason.

