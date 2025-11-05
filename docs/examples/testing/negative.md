---
title: Testing — Negative
---

Jest-only suite without SDK mocks (do not copy)

```js
// BAD: no SDK mocks; slow Jest default
test('navigates', () => {
  window.open('/apply');
  expect(window.location.pathname).toBe('/apply');
});
```

