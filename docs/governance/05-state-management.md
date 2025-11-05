---
title: State Management
---

Allowed

- Redux/Zustand per MFE with namespaced slices.
- Cross-MFE communication via SDK/events only.

Red Flags

- Shared global stores across MFEs; cross-app selectors; `window.postMessage` without SDK.

