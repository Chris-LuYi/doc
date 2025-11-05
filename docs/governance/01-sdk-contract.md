---
title: SDK Contract (athena-daas-sdk)
---

Requirements

- Import and use `athena-daas-sdk` for navigation, deeplinks, overlays/modals, storage, http, auth, telemetry, device, clipboard/share.
- Feature detection via `sdk.capabilities`; no platform sniffing.

Red Flags

- Missing SDK import; custom bridges bypassing capability checks; direct `window.*`/`navigator.*`.

See examples: examples/sdk-usage/positive and examples/sdk-usage/negative

