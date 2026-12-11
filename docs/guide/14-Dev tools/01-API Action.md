---
title: API Action and IoT server
tags:
  - API
  - Developer
---

The **API Action** icon in the top menu (a `</>` icon) opens tools for developers and integrators. The left menu has three screens.

![API Action - Client](./dev-01-client.png)

| Screen | Purpose |
|---|---|
| **API Action - Client** | Register a web API that is called from the viewer's browser when something on a page is clicked. Use it from the page action **API Event**. Click **+ Add** and fill in the **API Name** and its request settings. |
| **API Action - Server** | Create endpoints that outside systems can call to send commands to SCLAB. Click **Token Generate** to create an access token, then **+ Add** to create an endpoint (**API Name**, **Endpoint URL**). Keep the token secret like a password. |
| **SCLAB IoT Server** | The IoT server of the site (MQTT/IoT devices). See [IoT](../03-Load%20Data/02-IoT.md). |

The **Developer documentation** button at the bottom left opens the technical API reference.

:::warning
Never paste your token in public places. If it leaks, click **Token Generate** to create a new one.
:::

:::tip Glossary
- **API**: a way for programs to talk to each other.
- **Endpoint URL**: the web address a program calls.
- **Token**: a long secret string that proves who is calling.
:::
