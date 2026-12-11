---
title: Threshold setting (alarms and server check)
tags:
  - Visualizations
  - Threshold
  - Alarm
---

A **threshold** is a limit you set on a value. When the data crosses it, SCLAB colors the value, lights a [lamp](../08-Layout/02-Lamp%20setting.md), sends an **alarm**, or runs an **action** (for example an [AI Agent](../12-AI%20Agent/05-Run%20AI%20Agent%20action.md) that sends an SMS). The same **Threshold setting** is in the chart editor, the table editor and the location editor.

:::tip Glossary
- **Threshold**: one rule, for example "sales from 0 up to (but not including) 50 is *Low*, shown in green".
- **Alarm**: the warning sent when a value matches a threshold (it appears in the bell list of the [top menu](../02-User%20Interface/01-TOP%20menu%20guide.md)).
- **Action**: what SCLAB does besides the alarm, for example run an AI Agent.
- **Server check**: SCLAB checks the data on the server by itself, even when nobody has the page open.
:::

## Open the threshold setting

1. In the **Data editor**, open the chart (or table, location) editor of a data hexagon. See [chart editor](./02-Create%20a%20bar%20chart.md).
2. In the middle column, tick **Threshold setting**.

![Threshold setting groups](./viz-05-threshold.png)

The top of the setting has four group cards. They apply to **all** thresholds of this chart.

| Group | Item | What it does |
|---|---|---|
| **Display** | **Show thresholds on site** | Also shows the threshold ranges on the published page. (Not shown for 3D status flows.) |
| **Judgement** | **Data verification method** | **Last data only** checks the newest value; **All data** checks every value. |
| **Alert** | **Interval** | How often the alarm is repeated. See [Alarm repeat](#alarm-repeat). |
| **Server check** | **Server check interval** | How often the server looks at the data. See [Server check](#server-check). |

## Threshold cards

Each threshold is one card. When you add column and row data, the first threshold is created for you. Until then you see *No thresholds yet*.

![Threshold cards](./viz-10-threshold-cards.png)

The head of a card shows:

- the **number** of the threshold;
- the **color**;
- a one-line **summary of the condition**, for example `0 ≤ Value < 50` or `100 ≤ Value`;
- the **action** button (lightning icon) to add an action, and the **×** button to delete the card (a card is not deletable while it is the only one).

Inside the card:

1. **Columns data**: the column to check.
2. **Threshold Name**: a name for the rule.
3. **Condition**: the minimum value, a comparison sign (`<` or `≤`), the word **Value**, another sign and the maximum value. Leave the maximum empty to mean "no upper limit" (∞); then you can also use `>` and `≥`.
4. **Color**: the color of the range.

Click **+ Add threshold** at the bottom for the next card. Ranges are usually written so that they follow each other, for example *Low* `0 ≤ Value < 50`, *Normal* `50 ≤ Value < 100`, *High* `100 ≤ Value`.

## Alarm repeat

**Alert > Interval** decides how often the alarm and the action are repeated while the value stays inside the same threshold.

- **Once**: the alarm and the action run **one time** while the condition holds.
- A number with **Second / Minute / Hour / Day** (for example `30` `Minute`): while the condition continues, the alarm and the action repeat **every 30 minutes**.

:::note
For data that is checked by the server, the repeat can never be faster than the [server check interval](#server-check). If you choose 1 minute for the repeat but the server checks every 5 minutes, the alarm is sent at most every 5 minutes.
:::

## Server check

The server (not your browser) can check the data on a schedule, so alarms and actions work **even when nobody opens the page**.

### Server check interval

Choose it per chart under **Server check > Server check interval**: **1 minute**, **5 minutes (default)**, **10 minutes**, **30 minutes**, **1 hour**, **6 hours** or **24 hours**.

| Data type | How it is checked |
|---|---|
| **Union**, **API** | By the server at the chosen interval. |
| **CSV** | By the server at the chosen interval; a CSV is judged only when its content has changed since the last check. |
| **IoT (MQTT), Kafka** | Judged **immediately when each message arrives**. There is no interval to set; the box shows **Real-time** and is disabled. |

### What the server uses

- **Only the published site is checked.** If you change thresholds in the editor and only **Save**, the server keeps working with the old ones. Click **Publish**; from then on the changed thresholds are used.
- For an **API**, the server calls the API by itself. Variables use the **default value** of each variable, and date variables are calculated from the time of the check.
- These data **cannot** be checked by the server, and a notice appears at the top of the threshold setting:
  - **Data Hub (paid) APIs** and **virtual APIs**.
  - APIs that use a **variable without a default value**. Set a default value for the variable to fix it.

![Server cannot check this threshold](./viz-12-threshold-no-default.png)

### When the server check stops

If the data cannot be loaded **10 times in a row** (for example the API address is wrong or the server of the API is down), the server **stops checking that data** and sends **one** notification to the site administrator. A red notice appears at the top of the threshold setting with the number of failures, the time and the reason.

![Server check has stopped](./viz-11-threshold-stopped.png)

To start again:

- **Edit and save the data settings** (for example fix the API address). The check restarts by itself.
- Or click **Restart** in the notice to restart it right away.

:::tip
Open the threshold setting of the chart if alarms suddenly stop coming. A red *Server check has stopped* notice tells you why.
:::

## Add an action

Click the action button of a card to run something when that threshold matches, for example **Run AI Agent**. See [Run an agent from a page](../12-AI%20Agent/05-Run%20AI%20Agent%20action.md) and [Action setting](../08-Layout/03-Action%20setting.md).
