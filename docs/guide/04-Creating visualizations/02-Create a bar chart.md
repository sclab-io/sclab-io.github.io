---
title: Create a bar chart (chart editor guide)
tags:
  - Visualizations
  - Barchart
---

This page explains the **chart editor**. Every chart type (bar, line, pie, number, ...) uses the same screen, so what you learn here applies to all of them.

## Open the chart editor

1. In the **Data editor**, click a data hexagon (CSV, API, MQTT Data, ...). Four dashed icons appear around it.
2. Click the **chart** icon (a small bar chart). The editor opens in a full-screen window with three columns.

![Chart editor](./viz-01-chart-editor.png)

| Column | What it is |
|---|---|
| Left | The **chart name** box, the **Preview**, and the **Chart list** (the chart types). |
| Middle | **Data mapping**: which data goes where. |
| Right | **Chart settings**: colors, legend, axes, ... |

## Step 1: choose a chart type

In the **Chart list** click the type you want. Scroll the list to see all of them.

![Chart types](./viz-02-chart-types.png)

Types include **Treemap**, **Doughnut (percent)**, **Text** (a big number), **Color**, **Progress bar**, **Comparison Metric**, **Line**, **Mixed** (bars + line), **Bar**, **Radar**, **Horizontal Bar**, **Pie**, **Doughnut**, and the "Basic" family (**Basic Line**, **Basic Bar**, **Basic Scatter**, **Linear regression**, **Polynomial regression**, **Basic Pie**, **Calendar Pie**, **Boxplot**, **Basic Candlestick**, **Basic Radar**, **Basic Gauge**). Types marked *(White)* or *(Dark)* only differ by theme.

## Step 2: map your data

![Bar chart mapping](./viz-03-bar-mapping.png)

1. **Columns data**: the field that forms the horizontal categories (for example Month). Click **Select** and tick the column. Tick **Using dynamic columns** if the column set changes with the data.
2. **Row data**: the numbers to draw (for example Sales). You can add several.
3. **Sort**: choose a column and **Ascending** or **Descending**. Tick **Use on site** to let viewers sort.
4. **Data transpose**: swaps rows and columns.
5. Type a **chart name** at the top left. The **Preview** updates immediately.

## Step 3: adjust the chart settings

Use the right column. Main groups:

- **General**: **Download data from SITE** (viewers can download the data), **Show title**, **Show legend** (position, size, font size, scroll).
- **Color**: **Change theme** (White/Dark), **Chart Color Scheme**, **Custom Color Scheme** (click **Save color scheme** to reuse it).
- **Display**: grid line color, **Row show** (start index and number of characters of the labels), **Show value**, **Fixed decimal places**.
- **Axis settings**: **Multi axis** (use several value axes), **Axis value** min/max, column/row axis colors, **Unit**, **Stacked chart**, **Use X-axis zoom**, **Use Y-axis zoom**.

![More chart settings](./viz-04-chart-settings-bottom.png)

## Threshold setting (alarm colors)

Tick **Threshold setting** to color or alarm values that cross a limit.

![Threshold setting](./viz-05-threshold.png)

1. Tick **Threshold setting**. Optionally tick **Show thresholds on site**.
2. **Data verification method**: check **Last data only** or **All data**.
3. For each rule (one card) choose the **Columns data** it checks, a **Threshold Name**, the **Condition** (min and max with `<`, `≤`) and a **color**. Click **+ Add threshold** for more rules.
4. Optionally set the alarm repeat (**Interval**) and the **Server check interval**.

Every item, the server check and the "server check has stopped" notice are explained in [Threshold setting](./08-Threshold%20setting.md). See also [Lamp setting](../08-Layout/02-Lamp%20setting.md).

## Add Action

**Add Action** (top of the middle column) makes the chart react to a click, for example moving to another page. The actions are the same as in the page editor; see [Action setting](../08-Layout/03-Action%20setting.md).

## Save

Click **Save**. A new chart hexagon appears next to the data. Drag it onto a page later (see [Page editor](../07-Page%20editor%20interface/01-Setting.md)).

:::tip Glossary
- **Legend**: the key that explains the colors.
- **Threshold**: a limit value; crossing it changes color or triggers an alarm.
- **Transpose**: swap rows and columns.
:::
