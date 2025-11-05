---
title: Responsibility Matrix
---

Host (React DaaS) owns

- Navigation, route composition, containers (route/overlay/modal/drawer), loading UX.
- Deeplinks registry and resolution; cross-app orchestration.
- Remote data common services; logout; logging/telemetry; auth/session; theme.
- Capability detection, platform adapters, and company UI (`webstudio/dls`).

MFE owns

- Feature pages, local state, intents (deeplink keys + params), i18n strings.
- UI composition using DLS; data shaping; domain logic.

Scan Signals

- Top-level routers; custom overlay managers; direct storage/auth/http; custom theme providers.

