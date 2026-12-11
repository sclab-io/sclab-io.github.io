---
title: Create IoT chart
tags:
  - Visualizations
  - IoT
---

IoT data (see [IoT](../03-Load%20Data/02-IoT.md)) arrives continuously, so IoT charts can update **live**.

1. In the **Data editor**, click the yellow-green **MQTT Data** hexagon and then the **chart** icon.
2. Choose a line chart (for example **Line (White)** or **Basic Line**) in the **Chart list**.
3. Map the **Columns data** (usually the time field) and the **Row data** (the measured value). See [the chart editor guide](./02-Create%20a%20bar%20chart.md) for every field.
4. For live charts, tick the **Time series** option in the chart settings. When the chart is on a page, viewers can search by time or date range and watch the **LIVE** display.
5. Optionally set a **Threshold setting** (name, value, color) to highlight dangerous values. IoT data is judged the moment each message arrives (see [Threshold setting](./08-Threshold%20setting.md)).
6. Enter a chart name and click **Save**. A chart hexagon appears next to the IoT hexagon.
