---
title: State — Negative
---

Global window bus and cross-app store (do not copy)

```ts
// BAD: leaking globals
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).appStore = { /* shared across MFEs */ };

window.addEventListener('message', (e) => {
  if (e.data.type === 'CART_ADD') {
    // BAD: cross-app coupling
  }
});
```

