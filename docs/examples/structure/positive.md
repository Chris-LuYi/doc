---
title: Structure — Positive
---

Feature-first imports and organization

```ts
// src/features/account/routes.tsx
export const routes = [
  {path: '/', element: <AccountHome/>},
  {path: '/details', element: <AccountDetails/>},
];

// src/features/account/api/getAccount.ts
export async function getAccount(id: string) { /* ... */ }

// src/shared/components/Avatar.tsx
export function Avatar() { /* ... */ }
```

