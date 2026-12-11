---
title: AI Agent overview
tags:
  - AI Agent
---

An **AI Agent** is an automated workflow you build by connecting **blocks** on a canvas. For example: "every morning, read yesterday's sales, ask the AI to write a summary, and send it by email". You do not write code; you drag blocks and join them with lines.

## Open the AI Agent screens

In the top menu click the **AI Agent** icon (a chip with "AI"). The left side shows these sections:

| Menu | What it is for |
|---|---|
| **Agents** | The list of agents (beta). Create, open and manage agents. |
| **Logs** | The run history of every agent: state, agent, created at, last run, run time. |
| **MCP** | Register external MCP servers whose tools an agent can use. |
| **Vector DB** | Documents stored for AI search (knowledge base). |
| **Tool Bank** | Reusable tools shared between agents. |
| **SCLAB Vision** | Camera (CCTV) analysis server. |

![AI Agent list](./ai-01-list.png)

The **AI Agent list** groups agents by user: user name, email, number of agents and created date. Click a row to see that user's agents.

## Build an agent step by step

1. Open **AI Agent** > **Agents** and click the add button to create an agent. Give it a name.
2. Open the agent. An empty canvas appears with a block menu.
3. Drag a **trigger** block (what starts the agent), for example **Date** (a schedule), **Action** (started from a page), **Webhook** or **Form**.
4. Drag more blocks and connect them from left to right by dragging from one block's output dot to the next block's input dot.
5. Double-click a block to open its **Block Setting** and fill in the fields.
6. Use **Test** at the bottom to run the agent once and check the result.
7. When it works, turn on **Activate** so it runs automatically.

### Block types

| Group | Blocks | Purpose |
|---|---|---|
| Triggers | Date, Action, Webhook, Form | Start the agent |
| Logic | Group, Iterator, Extract Variable, Code | Loop, group and transform values |
| Producers | Import Data, Get Data from User, Input Text, LLM, Image Generation, Upload File, Vector DB Search | Create or fetch data |
| Consumers | Join, Split, LLM Classifier, Read File, Summarize | Process the data passed in |
| Deliver | SMS, Email, File, HTML to PDF, Vector DB Save, Response, Call Other Agent, Report, AI Slide | Send or save the result |

:::note
The available blocks can differ by plan and version. Hover a block in the menu to see its description.
:::

## Run an agent from a page (Run AI Agent action)

You can start an agent when a viewer clicks something on a page.

1. In the agent, open the **Action** trigger block and check the variables you want to receive (**Use**). Turn on **Runnable from actions** for the agent.
2. In the Page editor, select a layout item (a chart, table, text, ...) and click the gear icon to open **Layout Setting**.
3. At the bottom click **Add Action** and choose the action type **Run AI Agent**.
4. Select the **Agent** and the **Trigger**, then type a value for each variable. You can insert tokens such as `{{value}}`, `{{label}}`, `{{series}}` and `{{rowIndex}}`, which are replaced by what the viewer clicked.
5. Click **OK** and publish.

## Logs

Open **Logs** to see each run. Use it first when an agent does not behave as expected.

![AI Agent logs](./ai-05-logs.png)

## Glossary

- **Block**: one step of the workflow.
- **Trigger**: the block that starts the workflow.
- **LLM**: the large language model (AI) that writes or classifies text.
- **Webhook**: a web address that starts the agent when another system calls it.
- **MCP**: a standard way to give AI access to outside tools.
- **Vector DB**: a store that lets the AI search documents by meaning.
