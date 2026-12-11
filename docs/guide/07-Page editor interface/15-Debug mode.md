---
title: Debug mode
tags:
  - Page
  - Debug
---


**Debug mode** helps you find out why a page does not behave as expected, for example why a chart did not refresh after a click.

![Debug mode](./pg-17-debug.png)

1. At the bottom of the left menu click **Turn debug mode on**. A **DEBUG** bar appears at the top right and a dark panel opens. (Click the button again, now **Turn debug mode off**, to leave it.)
2. In a published site, debug mode needs a **Token**: click **Token** and **Issue debug token**. The token is valid for 12 hours.
3. Use the tabs:
   - **Variables**: which action changed which variable.
   - **Data flow**: every data request and its result.
   - **Lineage**: which data, actions and unions are connected to the clicked layout.
   - **Actions**: the actions of the page. Click the circle to set a **breakpoint**; the action pauses right before it runs. **Step mode** pauses at every action.
   - **AI**: ask questions such as "Why was nothing refreshed?". By default only column names, not values, are sent to the AI.
4. Click a layout to see its data and actions.

:::tip Glossary
- **Breakpoint**: a place where execution stops so you can inspect it.
- **Lineage**: the chain of data a layout depends on.
:::
