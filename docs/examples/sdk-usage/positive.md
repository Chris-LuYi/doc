---
title: SDK Usage — Positive
---

Using athena-daas-sdk for navigation and http

```ts
import {sdk} from 'athena-daas-sdk';

export function ApplyButton() {
  return (
    <button
      onClick={() =>
        sdk.deeplink.open({key: 'APPLY_PAGE', params: {id: '123'}}, {prefetch: true})
      }
    >
      Apply
    </button>
  );
}

export async function loadProfile(id: string) {
  const res = await sdk.http.get(`/profile/${id}`);
  return res.data;
}
```

