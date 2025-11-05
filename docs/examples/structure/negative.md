---
title: Structure — Negative
---

Global dumping ground and cross-feature coupling (do not copy)

```ts
// BAD: everything in src/components
src/components/
  AccountCard.tsx
  CheckoutCard.tsx
  ProfileForm.tsx

// BAD: cross-feature imports without shared
import CheckoutForm from '../components/CheckoutForm';
```

