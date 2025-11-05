---
title: Styling — Positive
---

Use DLS primitives and data-* attributes

```tsx
import {Button, Card, Text} from 'webstudio/dls';

export function ProfileCard({active}: {active: boolean}) {
  return (
    <Card data-active={active}>
      <Text as="h2">Profile</Text>
      <Button as="a" href="#">Open</Button>
    </Card>
  );
}
```

Light styled-components wrapper

```tsx
import styled from 'styled-components';
import {Card} from 'webstudio/dls';

export const EmCard = styled(Card)`
  border: 1px solid var(--border-subtle);
`;
```

