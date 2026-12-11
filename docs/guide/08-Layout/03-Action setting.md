---
title: Action setting
tags:
  - Layout
---

An **action** is what happens when a viewer clicks a layout (or when a threshold is crossed). You can add several actions to one layout.

:::tip Glossary
- **Action**: a reaction to a click, such as changing another layout, opening a link or starting an AI Agent.
- **Token**: a placeholder like `{{label}}` that is replaced by what the viewer clicked.
:::

## Add an action step by step

1. Click the layout, click the **gear** icon and scroll to the bottom of **Layout Setting**.
2. Click **Add Action**. An action box appears.

![Action added](./lay-03-action-added.png)

3. In the box choose the **action type** from the list. The fields below change with the type.
4. Fill in the fields and click **OK >**, then publish the page.
5. Click the trash icon of a box to remove it (a confirmation window appears).

At the bottom of the panel:

- **Copy Action** copies all actions of this layout and **Paste Action** pastes them into another layout, which saves time.
- **Reset** clears the layout's settings.

:::note
When several actions are added, they run from the top to the bottom. Use **Wait** to put a pause between two actions.
:::

## Action types

| Action type | What it does | Fields |
|---|---|---|
| **Change Layout** | Puts chart/table data into a layout of a page. | **Pages To** (the page), **Layout To** (the layout), **Data Type** (Map, 3D Scene, Chart, Youtube, I-frame, Pivot, Form, Table, Combine, SCLAB GPT, CCTV), **Data Select**. |
| **Layout Display** | Shows or hides a layout. | The layout and whether to show or hide it. |
| **Change Layout Text** | Changes the text of a layout. | The layout and the new text; tokens such as `{{label}}` can be used. |
| **Change Layout State** | Enables or disables a layout. | The layout and the state. |
| **Layout Refresh** | Reloads the data of a layout. | The layout to refresh. |
| **Clear Item** | Empties a layout. | **Layout to clear item**. |
| **Group Display** | Shows or hides all layouts with a group name. | **Group To** (the **GROUP NAME** from Layout Setting). |
| **Move Location** | Moves a map to a location. | **Map Select**, **Location Select**; you can also click the cursor icon and pick latitude and longitude on the map. **Use location keys**, **Use GIS keys**. |
| **Camera View** | Moves the 3D scene camera to a saved view. | **3D Scene Select**, **Camera View Select**. |
| **Link** | Moves to a page or opens an internet address. | **Link Type** (**Move Page** / **Internet Address**), **Link**, **Navigation Type** (**Current Tap** / **New Tap**). |
| **API Event** | Sends an event to an API. | **Event Data**. |
| **API Variable** | Changes an API variable. | **Variable Select**, **Variable Type**, **Value**. |
| **API Refresh** | Calls an API again. | The API to refresh. |
| **IOT Action** | Sends a command to an IoT server. | **Select IOT Server**, **Value**. |
| **Kafka Action** | Sends a message to a Kafka server. | **Select Kafka Server**, **Value**. |
| **Run AI Agent** | Starts an AI Agent. | **AI Agent** and its variables. See [Run an agent from a page](../12-AI%20Agent/05-Run%20AI%20Agent%20action.md). |
| **Wait** | Waits before the next action. | **Time MS** (milliseconds; 1000 = 1 second). |
| **Map Search** | Searches the map. | The map and the search text. |
| **I-frame Action** | Controls an i-frame. | **Select I-frame**, **Value**. |

## Examples

**Change Layout**: show the clicked chart in a big layout.

![Change Layout](./lay-04-action-change-layout.png)

**Link**: open another page.

![Link](./lay-05-action-link.png)

**Layout Display**: show or hide a layout.

![Layout Display](./lay-07-action-layout-display.png)

**Wait**: pause between actions.

![Wait](./lay-08-action-wait.png)

**Run AI Agent**: start an AI Agent and send values such as the clicked month.

![Run AI Agent](./lay-06-action-run-ai-agent.png)

## Tokens

Many text fields accept the tokens `{{value}}`, `{{label}}`, `{{series}}`, `{{row.…}}` and others. They are described in [Run an agent from a page](../12-AI%20Agent/05-Run%20AI%20Agent%20action.md#tokens).
