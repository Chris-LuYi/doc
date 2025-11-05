---
title: Styling, Theming & UI
---

Guidance

- Use `webstudio/dls` primitives and host theme; avoid custom design system clones.
- styled-components: avoid overuse/unnecessary wrappers; prefer composition and `as` prop.
- Avoid meaningless `div` wrappers; keep DOM lean.
- Use `data-*` attributes for stateful styling and test hooks.

Red Flags

- Multiple root `ThemeProvider`s; hardcoded hex tokens; `!important` overrides; deep nested wrappers.

Examples: examples/styling/positive and examples/styling/negative

