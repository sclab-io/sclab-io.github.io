---
title: Run an agent from a page (Run AI Agent action)
tags:
  - AI Agent
  - Action
---


A viewer can start an agent from a published page: by clicking a button, a chart bar, a table row, or when a **threshold** is crossed. This is done with the page action **Run AI Agent**.

## Step 1: prepare the agent

1. In the [Agent editor](./02-Agent%20editor.md) click **Variables** and add the variables the page will send, for example `region` and `month`.
2. Add an **Action Trigger** block and open it. Under **Expose Variables** tick **Use** for each variable, add a **Description**, and tick **Required** if the value is mandatory. Click **OK**.
3. Turn **Run in action** on in the bottom bar (the **Runnable from actions** switch) and turn **Activate** on.

![Bottom bar with Run in action](./ai-08-bottom-bar.png)

## Step 2: add the action on the page

1. Open the page in the **Pages** editor and click a layout (for example a chart or a button).
2. Click the **gear** icon of the toolbar to open **Layout Setting** and scroll to the bottom.
3. Click **Add Action**.
4. In the action type list choose **Run AI Agent**.

![Run AI Agent action](../08-Layout/lay-06-action-run-ai-agent.png)

If you see *No active AI Agent has 'Runnable from actions' on and an Action Trigger block.* then Step 1 is incomplete.

5. Under **AI Agent** choose your agent. One box appears for each variable that you ticked **Use**; a star marks required ones.
6. Type a fixed value (for example `Seoul`) or insert a **token**.

![Agent selected with variables](../08-Layout/lay-09-run-ai-agent-agent-selected.png)

7. Click **OK**, then **Publish**.

## Tokens

Use the `{ }` list next to a box or type a token. A token is replaced by what the viewer clicked. You can mix text and tokens, for example `Sales of {{label}}: {{value}}`.

| Token | Meaning |
|---|---|
| `{{value}}` | The clicked value. |
| `{{label}}` | The label (for example the month or region name). |
| `{{series}}` | The series (legend) name. |
| `{{row.…}}` | A column of the clicked row (tables). |
| `{{rowIndex}}` | The row number. |
| `{{min}}`, `{{max}}`, `{{color}}`, `{{fieldPath}}` | Threshold and extra information. |
| `{{topic}}`, `{{time}}`, `{{date}}` | IoT topic and time of the data. |

The list groups the tokens as **Chart/table click**, **Threshold** and **Common**. The **Usage and variables** help icon next to **AI Agent** explains them again.

## Use it from a threshold

The same **Add Action** is available in the **Threshold setting** of charts, tables and in the lamp of a layout, so an agent can send an SMS or an email when a value becomes dangerous. See [Threshold setting](../04-Creating%20visualizations/08-Threshold%20setting.md), [Create a bar chart](../04-Creating%20visualizations/02-Create%20a%20bar%20chart.md) and [Lamp setting](../08-Layout/02-Lamp%20setting.md).

### Use the threshold values inside the agent

A threshold passes its values to the agent through the variables you exposed in the **Action Trigger** block. For each variable, type fixed text or a token (see the table above). With a threshold these tokens are filled:

| Token | Value |
|---|---|
| `{{value}}` | The value that matched the threshold. |
| `{{label}}` | The **Threshold Name** of the card. |
| `{{min}}`, `{{max}}` | The minimum and maximum of the condition (`{{max}}` is empty when there is no upper limit). |
| `{{color}}` | The color of the threshold. |
| `{{fieldPath}}` | The checked field (column). |
| `{{topic}}` | The IoT or Kafka topic (empty for other data). |
| `{{time}}` | The time of the check, as an ISO 8601 UTC time such as `2026-12-12T01:50:00.000Z`. |
| `{{thresholdId}}` | The id of the threshold. |

Example:

1. In the agent, add the variables `level`, `reading` and `when`, and expose them in the **Action Trigger** block.
2. In the threshold action, type `level` = `{{label}}`, `reading` = `{{value}}` and `when` = `{{time}}`.
3. In a block of the agent (for example an [SMS block](./04-SMS%20block.md) or an LLM prompt), write `{{level}}: {{reading}} at {{when}}`.

The agent receives the text after the tokens are replaced, so inside the agent you only use your own variable names. A token that has no value is sent as an empty text. Changes to a threshold action reach the server check only after **Publish** (see [Threshold setting](../04-Creating%20visualizations/08-Threshold%20setting.md#server-check)).
