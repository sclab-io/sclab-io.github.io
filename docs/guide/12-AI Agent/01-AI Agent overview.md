---
title: AI Agent overview
tags:
  - AI Agent
---


An **AI Agent** is an automated workflow you build by connecting **blocks** on a canvas. For example: "every morning, read yesterday's sales, ask the AI to write a summary, and send it by SMS or email". You do not write code: you drag blocks onto the canvas and join them.

:::tip Glossary
- **Block**: one step of the workflow (start, fetch data, ask the AI, send a message ...).
- **Trigger**: the block that starts the workflow (a schedule, a button on a page, a web call, a form).
- **LLM**: the large language model (the AI) that writes or analyzes text.
- **Webhook**: a web address that starts the agent when another system calls it.
:::

## Open the AI Agent screens

In the top menu click the **AI Agent** icon (a chip with "AI"). The left side lists these sections:

| Menu | What it is for | Page |
|---|---|---|
| **Agents** | Create, open and manage agents. | this page, [Agent editor](./02-Agent%20editor.md) |
| **Logs** | The run history of every agent. | below |
| **MCP**, **Vector DB**, **Tool Bank**, **SCLAB Vision** | Connections an agent can use. | [MCP, Vector DB, Tool Bank and Vision](./06-MCP%20Vector%20DB%20Tool%20Bank.md) |

![AI Agent list](./ai-01-list.png)

The first screen, **AI Agent list**, groups agents by user: **User name**, **Email**, **Number of agents** and **Created At**. Click a row to see that user's agents.

## Create an agent

1. Click the user's row. The agent cards appear.

![Agent cards](./ai-15-agent-cards.png)

2. Click the dashed **Create Agent** card. A new card appears.
3. On the card:
   - the top box is the **Agent Name** (click to rename);
   - **Agent Info** is a free memo;
   - the **toggle** is **Active agent** (turn it on to let the agent run);
   - the icons are **Data Permission**, **Copy**, **Edit** and **Delete**.
4. Click **Edit** to open the [Agent editor](./02-Agent%20editor.md) and build the workflow.

## Logs

**Logs** shows every run: **State**, **Agent**, **Created At**, **Last run** and **Run Time**. Look here first when an agent does not behave as expected.

![AI Agent logs](./ai-05-logs.png)

- **Live list**: while you look at page 1, a new run appears at the top by itself, and a running row updates when it ends. Pages 2 and later stay fixed, so you can read them without the list moving.
- **State color**: the dot in the **State** column shows how the run went. Point at the dot to see its name.

| Color | State | Meaning |
|---|---|---|
| Blue, blinking | **Running** | The agent is running now. **Run Time** counts up every second. |
| Green | **Completed** | The run finished normally. |
| Red | **Failed** | The run ended with an error. |
| Purple | **Stopped** | The run was stopped. |

- **View log**: click the **View log** button (the document icon, to the left of the edit button), the **agent name** or the row to open the log of that run, block by block.
- **Edit** (the pencil icon) opens the agent in the [Agent editor](./02-Agent%20editor.md).

## Where to go next

1. [Agent editor](./02-Agent%20editor.md): the canvas, the bottom bar and variables.
2. [Blocks](./03-Blocks.md): what every block does.
3. [SMS block](./04-SMS%20block.md): send text messages with NHN Cloud or Twilio.
4. [Run an agent from a page](./05-Run%20AI%20Agent%20action.md): start an agent from a button, a chart click or a threshold.
5. [MCP, Vector DB, Tool Bank and Vision](./06-MCP%20Vector%20DB%20Tool%20Bank.md).
