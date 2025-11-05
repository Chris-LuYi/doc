---
title: Testing — Positive
---

Vitest + RTL with SDK mock

```ts title="vitest.setup.ts"
import {vi} from 'vitest';

vi.mock('athena-daas-sdk', () => ({
  sdk: {
    deeplink: {open: vi.fn()},
    http: {get: vi.fn(), post: vi.fn()},
    auth: {logout: vi.fn()},
    capabilities: { platform: 'web' },
  },
}));
```

```ts title="Component.spec.tsx"
import {render, screen, fireEvent} from '@testing-library/react';
import {ApplyButton} from './ApplyButton';
import {sdk} from 'athena-daas-sdk';

it('opens deeplink', () => {
  render(<ApplyButton />);
  fireEvent.click(screen.getByText('Apply'));
  expect(sdk.deeplink.open).toHaveBeenCalled();
});
```

