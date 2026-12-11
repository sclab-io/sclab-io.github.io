---
title: Form
tags:
  - Form
---

A **form** is a questionnaire (survey, application, registration) that visitors fill in on your published page. Their answers are stored and appear as a new data item that you can download.

:::tip Glossary
- **Form**: a set of questions with a **Submit** button.
- **Layout**: the rectangle of a page where the form is shown.
- **Hexagon**: the icon that represents one data item in the Data editor.
:::

## Create a form step by step

1. Open the **Pages** editor and click **Form** in the left menu. The **FORM LIST (Drag and drop)** panel opens. It has a search box and the **Create Form** button.

![Form list](./form-01-list.png)

2. Click **Create Form**. The **FORM** window opens.

![Empty form window](./form-02-create-empty.png)

3. Type the **Form Title**. In the large box under it you can write an explanation. If the box offers a rich text editor you can change style, color, font and alignment, and insert a table, an image link or a video.
4. Click **Add** to add a question. Click the list at the top-left of the question and choose its type:

![Question types](./form-03-question-types.png)

| Type | Use it when you want ... |
|---|---|
| **Short Answer** | a short text answer |
| **Long Sentence** | a long text answer |
| **Multiple choice questions** | the respondent to pick one option |
| **Check boxes** | the respondent to pick several options |
| **Linear Scale** | a rating on a scale, such as a preference from 1 to 5 |
| **Multiple choice Grid** | one choice per row of a grid of items |
| **Check boxes Grid** | several choices per row of a grid |
| **Date**, **Time** | a date or a time |
| **File Upload** | the respondent to upload a file |

On every question card:

- type the question text in **Question**;
- the **picture icon** adds an image to the question;
- the **copy icon** duplicates the question and the **trash icon** deletes it;
- the **switch** at the right makes the question required (**ON**) or optional (**OFF**).

![Filled form](./form-04-filled.png)

5. Click **OK >**. The form appears in the **FORM LIST**. Its **gear** icon edits it again and the **trash** icon deletes it.

![Form in the list](./form-05-list.png)

## Show the form on a page

1. Drag the form from the **FORM LIST** into a layout (drag and drop).
2. The layout shows the title, the questions and a **Submit** button.

![Form placed in a layout](./form-06-placed.png)

3. Click **Publish** in the top right. Open your site address to see the form as a visitor. Fill it in and click **Submit**.

## Check the answers

When a form is created, a green **hexagon** with the form's title appears in the **Data editor**.

![Form hexagon in the Data editor](./form-07-hexagon.png)

Click the hexagon. A small bar opens: the **table icon** at the left shows the answers, the **list** in the middle chooses the encoding (for example **UTF-8**) and the **download icon** at the right downloads the data.

![Hexagon menu](./form-08-hexagon-menu.png)

Click the table icon to see every answer: each row is one submission with its **Timestamp** and one column per question.

![Submitted answers](./form-09-data.png)

(The names and answers above are made-up test data.) The same data can be used in an AI Agent with **Import Data** (type **Survey Data**), or to start an agent with the **Form Trigger** block ([Blocks](../12-AI%20Agent/03-Blocks.md)).

## Mobile Form

The **Mobile Form** is a special form for reports written on a phone. It is described in [Mobile editor](../10-Mobile%20Editor/Mobile%20editor.md).
