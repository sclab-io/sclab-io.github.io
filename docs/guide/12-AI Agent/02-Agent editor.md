---
title: Agent editor
tags:
  - AI Agent
---


Open an agent with **Edit** on its card. The editor is a canvas where you place and connect blocks.

![Agent editor](./ai-02-editor.png)

## The screen

- **Blocks MENU** (left): the list of blocks, with **Search Block** at the top. Groups: **Trigger Blocks**, **Logic Blocks**, **Producer Blocks**, **Consumer Blocks** and **Deliver Blocks**. See [Blocks](./03-Blocks.md).
- **Canvas** (center): drop blocks here.
- **Bottom bar** (right): run and manage the agent.
- Top: the breadcrumb **AI Agent > user > agent name**, and **Undo / Redo**.

## Build a workflow step by step

1. **Add a trigger.** Drag a block from **Trigger Blocks** (for example **Date Trigger**) onto the canvas. Every agent starts from a trigger.
2. **Add more blocks.** Drag blocks from the menu onto the canvas, for example **Import Data**, then **LLM**, then **Email**. Use **Search Block** to find a block by name.
3. **Connect blocks.** Each block has an output dot on its right edge (a black circle with +) and an input on its left edge. Drag from one block's output to the next block's input; the order runs from left to right.
4. **Open a block.** Click the **edit** (pencil) icon at the top of a block, or double-click it, to open **Block Setting**. Each block's toolbar also has **Run** (test only this block), **Copy** and **Delete** (you are asked to confirm).
5. **Fill in the settings.** Every Block Setting window has **Block Name** and **Block Description** at the top, the settings on the left and the **Output** (the result of a test run) on the right. Click **OK** at the bottom to save.

![Block Setting example](./ai-06-llm.png)

6. **Test.** Click **Test Run** in the bottom bar and watch the **Output** of each block.
7. **Activate.** When the result is right, turn **Activate** on so that the trigger can run it.

## The bottom bar

![Bottom bar](./ai-08-bottom-bar.png)

| Button | What it does |
|---|---|
| **Test Run** | Runs the agent once from the chosen trigger (pick the trigger in the list under the buttons). |
| **Access** | Which data the agent may read (data permission). |
| **Activate** | Turns the agent on or off. |
| **Run in action** | Allows the agent to be started from a page action. See [Run an agent from a page](./05-Run%20AI%20Agent%20action.md). |
| **Variables** | Defines variables (see below). |
| **Log** | Opens the log of this agent. |
| **List** | Returns to the agent list. |

## Variables

Variables carry values into the workflow, for example the region to summarize. Click **Variables** to open the **Variables List**.

![Variables List](./ai-13-variables.png)

- Click **Add Variable** and type a **Key** (the name) and optionally a **Value**.
- **Static** variables always have the fixed value you typed; non-static variables receive their value when the agent is started (for example from a page action).
- Use a variable inside a block with the **V** button next to a text box, or by typing its name in double braces, for example `{{region}}`.

## Block settings of the most used blocks

**Date Trigger**: starts the agent on a schedule. Choose **No repeat**, **Daily**, **Weekly**, **Monthly**, **Yearly** or **Custom**, the **Start Date**, **Time**, **Interval** and **End Date**.

![Date Trigger](./ai-04-date-trigger.png)

**Import Data**: reads data from the Data editor. In **Select Data** choose the type (**API**, **CSV**, **UNION**, **IOT**, **KAFKA**, **Mobile Form**, **Survey Data**) and the data; you can pass **Params**, **Headers** and **Body**. The **Output** shows the rows.

![Import Data](./ai-05-import-data.png)

**LLM**: asks the AI. Pick the data in **Select Data**, write the **Prompt** (use the **V** button to insert variables and results of earlier blocks) and keep **Agent mode** on if the AI may use sub-agents and tools, or off for a single plain AI call. *Results produced by AI may contain errors; please verify.*

**Email**: send an email with **To**, **CC**, **Subject** (optionally **Use HTML**) and **Body**. The mail is sent from the system address shown in **From**.

![Email](./ai-10-email.png)
