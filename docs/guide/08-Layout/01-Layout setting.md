---
title: Layout setting
tags:
  - Layout
---

A **layout** is a rectangle on a page that shows a chart, a table, a map, text or an image. **Layout Setting** controls how this rectangle looks and behaves.

:::tip Glossary
- **Layout**: a rectangular area of the page.
- **Threshold / lamp**: a blinking light that warns you when data crosses a limit. See [Lamp setting](./02-Lamp%20setting.md).
- **Action**: something that happens when a viewer clicks the layout. See [Action setting](./03-Action%20setting.md).
:::

## Open Layout Setting

1. In the page editor, click the layout once. A small toolbar appears above it.
2. Click the **gear** icon (the eighth icon, **Setting**). A **Layout Setting** panel opens on the right.
3. Change the values, scroll down to see all of them, then click **OK >**.

![Layout Setting](./lay-01-setting.png)

The toolbar icons from left to right are **Edit**, **Copy**, **Move**, **Resize**, **Erase Item**, **Up**, **Down**, **Setting** and **Remove**.

## Fields

| Field | What it does |
|---|---|
| **NAME** | The name of the layout (for example `LAYOUT - 3`). Actions use this name to find the layout. |
| **GROUP NAME** | Layouts with the same group name can be shown or hidden together by the **Group display** action. |
| **Display** | **Automatic**: a layout with only a background color and no data is hidden on the published page; if it has data, text or a background image it is shown. **Show**: always shown. **Hide**: never shown (an action can show it later). |
| **LAYOUT BACKGROUND IMAGE** | Click the picture icon to choose an image for the background. |
| **Use Fixed Scroll Position** | **Use**: the layout stays in place while the page scrolls. **Do not use**: it scrolls with the page. |
| **IMAGE FILL METHOD** | **Contain**: the whole image is shown, possibly with empty space. **Cover**: the image fills the layout and may be cropped. |
| **LAYOUT** | The position and size: **X min / Y min** is the top-left corner and **X max / Y max** the bottom-right corner, as a percentage of the page. For example X min 50, Y min 12, X max 82.5, Y max 49. |
| **LAYOUT BACKGROUND COLOR** | The background color and its transparency. |
| **TEXT**, **TEXT SIZE**, **TEXT COLOR** | The text shown in the layout, its size and its color. |
| **TEXT STYLE** | Thickness: **Light**, **Regular**, **Bold**, **Black**. |
| **TEXT POSITION**, **TEXT ALIGN** | Where the text sits in the layout, and **Left / Center / Right / Both** alignment. |
| **LAYOUT TRANSPARENCY** | Makes everything in the layout (data, image, text) transparent at once. |
| **PADDING** | The empty space between the border and the content. |
| **MARGIN** | The empty space between the layout area and its border. |
| **BORDER STYLE**, **BORDER WIDTH**, **BORDER COLOR** | The type, thickness and color of the border. |
| **ROUND** | Corner radius. The larger the number, the rounder the corners; 50 makes a circle. |
| **CUSTOM STYLE** | Advanced: your own CSS style text. |

At the bottom you find **Lamp Settings** ([Lamp setting](./02-Lamp%20setting.md)) and **Add Action**, **Copy Action**, **Paste Action** and **Reset** ([Action setting](./03-Action%20setting.md)).

:::tip
You can also resize and move a layout directly: drag its corner (**Resize**) or use **Move**. The numbers in **LAYOUT** then update by themselves.
:::
