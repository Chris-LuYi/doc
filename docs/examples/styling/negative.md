---
title: Styling — Negative
---

Overuse of wrappers and hardcoded colors (do not copy)

```tsx
import styled from 'styled-components';

const Box = styled.div`
  background: #2196f3; /* BAD: hardcoded hex */
  color: #fff;
`;

export function ProfileCard() {
  return (
    <div>
      <div>
        <Box>
          <div>Profile</div>
        </Box>
      </div>
    </div>
  );
}
```

