---
title: UNION
tags:
  - DATA
  - UNION
---

**Union** combines data you already have in a group: join two CSV files, filter rows, or calculate new columns. You describe what you want and SCLAB builds an **SQL query** for you (SQLite syntax). You do not need to know SQL.

## Create a Union

1. In the Data editor, drag **Union** onto the board.
2. Type a **Union name**.
3. Under **Data Select**, tick the data you want to use (for example your CSV). Expand an item to see its columns.
4. In the box at the top, describe in your own words what you want, for example *"total sales per region"*, and press Enter. The AI writes the SQL. Tick **Pass sample data to AI** if you want the AI to see a few sample rows to write a better query.
5. Click **Run** to test. The **Result Table** tab shows the answer, the **SQL** tab shows the query. You can edit the SQL by hand.
6. Click **Save**. A Union hexagon appears. You can build charts, tables, pivots and locations from it like from any other data.

![Union editor](./data-08-union.png)

:::caution
AI-generated SQL may contain mistakes. Always check the result table before you use it.
:::

## UNION Data Flow
![UNION Data Flow](./UNION.png)
