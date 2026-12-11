---
title: CSV
tags:
  - DATA
  - CSV
---

A **CSV** file is a plain spreadsheet file (you can create it from Excel with *Save as CSV*). It is the easiest way to start.

## Upload a CSV file

1. Open the **Data** editor (see [Data editor overview](./00-Data%20editor%20overview.md)).
2. In the **MENU**, drag the **CSV** item onto the board and drop it.
3. A file picker opens. Choose a CSV file on your computer. You can also download open data, for example from a city data portal, and use it.
4. A blue hexagon with the file name appears on the board. Your data is ready.

![CSV data hexagon](./data-14-csv-hex.png)

Click the hexagon to show a small toolbar below it. From left to right:

| Button | What it does |
| --- | --- |
| Table | Shows the data in a table so you can check it. |
| Trash | Deletes this data. Charts made from it stop working. |
| Download | Downloads the data as a file. |
| Upload | Replaces the data with a new file. Charts built on it update automatically. |

:::tip Tips for a clean CSV
- Put the column names in the first row.
- Use one value per cell (no merged cells).
- Dates such as `2026-06` or `2026-06-30` are recognized as dates.
:::

Next, click the **chart**, **table**, **pivot** or **location** icon next to the hexagon to visualize the data: see [Creating visualizations](../04-Creating%20visualizations/02-Create%20a%20bar%20chart.md).

## CSV Data Flow
![CSV Data flow](./CSV.png)
