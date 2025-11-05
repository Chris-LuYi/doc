---
title: SDK Usage — Negative
---

Direct platform APIs and manual auth (do not copy)

```ts
// BAD: bypasses sdk
window.open('/apply');
localStorage.setItem('token', '...');

// BAD: manual http + auth
import axios from 'axios';
const api = axios.create({headers: {Authorization: 'Bearer ' + localStorage.getItem('token')}});

export async function loadProfile(id: string) {
  const res = await api.get(`/profile/${id}`);
  return res.data;
}
```

