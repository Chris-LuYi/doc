---
title: HTTP/Auth — Negative
---

Manual token handling and fetch (do not copy)

```ts
const token = localStorage.getItem('token'); // BAD

export async function fetchOrders() {
  const res = await fetch('/orders', {
    headers: {Authorization: `Bearer ${token}`}, // BAD
  });
  return res.json();
}

export async function logout() {
  document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC;'; // BAD
}
```

