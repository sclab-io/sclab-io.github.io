---
title: Lamp setting
tags:
  - Layout
---

A **lamp** is a blinking light on a layout that warns the viewer when a value crosses a limit (a **threshold**). A fire alarm lamp is a good picture: normal data shows nothing, dangerous data makes it flash.

![Lamp Settings](./lay-10-lamp.png)

## Set up a lamp

1. First set thresholds on the data. In the chart editor open **Threshold setting** and choose, for each limit, a condition (greater than, less than ...), a value and a color. See [Create a bar chart](../04-Creating%20visualizations/02-Create%20a%20bar%20chart.md). Locations have their own thresholds ([Create location data as CSV](../04-Creating%20visualizations/01-Create%20location%20data%20as%20CSV.md)).
2. Open **Layout Setting** of the layout and scroll to **Lamp Settings**.
3. In **LAMP DATA** choose the data whose threshold should drive the lamp, for example **Chart**. The list contains the data placed in the layout.
4. Set the lamp position and turn the lamp **ON** so that it blinks at that position when the condition is met.
5. Click **OK >** and publish.

The lamp color follows the color of the threshold that matches the current value. When the value changes into the range of another threshold, the color changes too. When the lamp data is **Location**, the color of the first threshold is shown while the rows are checked one by one.

## Run an action when the threshold is crossed

A threshold can also start an **action**, for example sending an SMS or an email with an AI Agent. In **Threshold setting** click **Add Action** and choose the action. See [Run an agent from a page](../12-AI%20Agent/05-Run%20AI%20Agent%20action.md). The threshold items, the alarm repeat and the server check (alarms even when no page is open) are explained in [Threshold setting](../04-Creating%20visualizations/08-Threshold%20setting.md).

![Add action in a threshold](./lay-02-lamp-action.png)
