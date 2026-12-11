---
title: Data editor overview
tags:
  - DATA
---

The **Data editor** is where you bring your data into SCLAB and turn it into charts, tables, pivots, and map locations. Click **Data** in the [TOP menu](../02-User%20Interface/01-TOP%20menu%20guide.md) to open it.

:::info Words used in this guide
- **Data group**: a folder-like board that holds related data. A new content starts with one group named **Default**. Click **Add new data group** on the Data page to make more.
- **Data source**: where the data comes from (a CSV file, an API, an IoT device, a database...).
- **Hexagon**: every data source and every chart you create is shown as a hexagon on the board.
:::

## The board

![Data editor](./data-01-editor.png)

1. **MENU** (left): the data sources you can drag onto the board.
2. **Board** (center): your hexagons. Drag them to rearrange.
3. **DATA LIST** (right): all data in this group as a list. Use the search box or the type tabs (CSV, API, IoT...) to find one.

## Data sources you can add

Drag an item from the **MENU** onto the board.

| Menu item | Use it when | Page |
| --- | --- | --- |
| **CSV** | You have a spreadsheet file on your computer. | [CSV](./01-CSV.md) |
| **API** | Data is available at a web address (REST/JSON). | [API](./03-API.md) |
| **MQTT Data** | An IoT device publishes values to an MQTT topic. | [IoT](./02-IoT.md) |
| **Agent Data** | Data lives in your own database and is collected by the SCLAB Agent. | [SCLAB Agent](./06-SCLAB%20Agent.md) |
| **MQTT Broker** | You need to register an MQTT server first. | [IoT](./02-IoT.md) |
| **Kafka Data / Kafka Broker** | Data arrives through an Apache Kafka stream. | [Kafka](./04-Kafka.md) |
| **Union** | You want to join or filter several data with an SQL query. | [Union](./05-Union.md) |
| **SCLAB GPT** | You want an AI chatbot that answers questions about your data. | [AI Agent](../12-AI%20Agent/01-AI%20Agent%20overview.md) |
| **DATA HUB** | You want to publish or buy data through the SCLAB Data Hub marketplace. | - |

## From data to visualization

After a data hexagon is created, a small group of icons appears next to it. Click an icon to build something from that data:

| Icon | You create | Editor |
| --- | --- | --- |
| Table | A table of rows and columns. | ![Table editor](./data-10-table.png) |
| Chart (axes) | A chart. See [Creating visualizations](../04-Creating%20visualizations/02-Create%20a%20bar%20chart.md). | ![Chart editor](./data-11-chart.png) |
| Pivot | A pivot table (summaries by group). | ![Pivot editor](./data-12-pivot.png) |
| Location pin | Pins for a map. | ![Location editor](./data-13-location.png) |

Created charts, tables, pivots and locations appear in the Page editor and Map editor panels, ready to drag onto a page or a map.

:::tip
Whenever a data source is updated, the charts built from it update too. You do not need to rebuild them.
:::
