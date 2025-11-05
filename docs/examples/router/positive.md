---
title: Router — Positive
---

MemoryRouter for internal navigation

```tsx
import {MemoryRouter, Routes, Route, Link} from 'react-router-dom';

export function FeatureRouter() {
  return (
    <MemoryRouter initialEntries={["/"]}>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/details" element={<Details/>} />
      </Routes>
    </MemoryRouter>
  );
}
```

BrowserRouter with host basename

```tsx
import {BrowserRouter} from 'react-router-dom';

export function MountedByHost({basePath}: {basePath: string}) {
  return (
    <BrowserRouter basename={basePath}>
      {/* routes here */}
    </BrowserRouter>
  );
}
```

