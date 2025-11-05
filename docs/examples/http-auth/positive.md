---
title: HTTP/Auth — Positive
---

Use SDK for http and auth

```ts
import {sdk} from 'athena-daas-sdk';

export async function fetchOrders() {
  const res = await sdk.http.get('/orders');
  return res.data;
}

export async function logout() {
  await sdk.auth.logout();
}
```

