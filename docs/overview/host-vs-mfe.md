---
title: Host vs MFE Overview
---

React DaaS Host Responsibilities

- Orchestrate routes, containers (route/overlay/modal/drawer), and loading UX.
- Provide `athena-daas-sdk` with strong-typed APIs for: navigation, deeplinks, storage, http, auth, telemetry, device, clipboard/share, file/print.
- Ship shared singletons: `react`, `react-dom`, `webstudio/dls`.
- Enforce capability detection via `sdk.capabilities` and CI.

MFE Responsibilities

- Implement domain features, pages, local state (Redux/Zustand), and intents (deeplink keys/params).
- Compose UI with `webstudio/dls`; follow host theme and tokens.
- Use SDK for remote data and platform capabilities; avoid direct platform APIs.

Red Flags (Blockers)

- Own routers/containers and global loading UX.
- Direct platform APIs (localStorage, cookies, window.open, navigator.*).
- Manual auth/http, token handling, or telemetry initialization.
- Sharing `react-router` or bundling host-provided singletons.

