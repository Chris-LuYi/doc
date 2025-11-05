---
title: Router — Negative
---

Root BrowserRouter and history manipulation (do not copy)

```tsx
// BAD: Root-level BrowserRouter inside an MFE
import {BrowserRouter} from 'react-router-dom';

export function App() {
  return (
    <BrowserRouter>
      {/* routes */}
    </BrowserRouter>
  );
}

// BAD: manual history/location
window.history.pushState({}, '', '/checkout');
location.assign('/apply');
```

