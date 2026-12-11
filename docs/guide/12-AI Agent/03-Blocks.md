---
title: Blocks
tags:
  - AI Agent
---


Blocks are grouped by their role. The color of a block shows its group: purple for triggers, teal for logic, orange for producers, blue for consumers and deliver blocks.

![Deliver blocks in the menu](./ai-03-palette-deliver.png)

**Producer** blocks create or fetch data, **Consumer** blocks work on data that arrives, and **Deliver** blocks send or save the final result.

### Triggers

| Block | What it does |
|---|---|
| **Date Trigger** | Starts the agent at a date and time, with repeat options. |
| **Action Trigger** | Starts the agent from a page action. Choose which variables to receive. |
| **Webhook Trigger** | Starts the agent when an outside system calls a web address. |
| **Form Trigger** | Starts the agent when a form is submitted. |

### Logic

| Block | What it does |
|---|---|
| **Group** | Groups several blocks to keep the canvas tidy. |
| **Iterator** | Processes items one by one in a loop. |
| **Extract Variable** | Takes values out of data into variables for later blocks. |
| **Code** | Runs your own JavaScript code to transform data. |

### Producers

| Block | What it does |
|---|---|
| **Import Data** | Reads data from the Data editor (API, CSV, UNION, IOT, KAFKA, forms). |
| **Get Data from User** | Asks the user for input through a form or prompt. |
| **Input Text** | A fixed text or message to use in later blocks. |
| **LLM** | Generates content with a large language model. |
| **Image Generation** | Creates an image from a text prompt. |
| **Upload File** | Uploads a text or image file for use in the workflow. |
| **Vector DB Search** | Finds similar documents in a vector database (for RAG: answers based on your documents). |

### Consumers

| Block | What it does |
|---|---|
| **Join** | Combines several data streams into one output. |
| **Split** | Splits text into parts by a separator or by chunk size. |
| **LLM** | Processes and analyzes incoming content with a large language model. |
| **Classifier** | Sorts data into categories with AI or rules. |
| **Read File** | Reads a file, with OCR (text recognition) for images. |

### Deliver

| Block | What it does |
|---|---|
| **SMS** | Sends text messages with NHN Cloud or Twilio. See [SMS block](./04-SMS%20block.md). |
| **Email** | Sends an automated email. |
| **File** | Delivers a file to a destination. |
| **HTML to PDF** | Converts a published page or HTML into a PDF after all data has loaded. |
| **Vector DB Save** | Stores data in a vector database for later search. |
| **Response** | Creates the final result shown to the caller when the agent runs. |
| **Call Other Agent** | Runs another agent and uses its answer as the output. |
| **Report** | Builds a report from the data. |
| **AI Slide** | Has the AI create Reveal.js slides and returns HTML. |

## Action Trigger settings

The **Action Trigger** block lists the agent's variables under **Expose Variables**.

![Action Trigger](./ai-11-action-trigger.png)

| Column | Meaning |
|---|---|
| **Use** | Tick to let a page action fill this variable. |
| **Variable Key** | The variable name. Add variables first in **Variables** (see [Agent editor](./02-Agent%20editor.md)). |
| **Description** | Help text shown to the person who sets up the page action. |
| **Required** | The page action must give this variable a value. |

The **Run** button tests the trigger.
