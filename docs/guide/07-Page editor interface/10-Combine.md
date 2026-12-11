---
title: Combine
tags:
  - Page Editor
---

A **Combine** adds interactive controls to a page: a dropdown, tabs, a calendar, a multi-select list or a search box. When the viewer changes a control, the value is sent to an **API** data item and the charts and tables that use that API refresh. In this way one page can show "sales of Seoul", "sales of Busan" and so on without building many pages.

:::tip Glossary
- **API data**: data that SCLAB fetches from a web address. See [API](../03-Load%20Data/03-API.md).
- **Param (parameter)**: a value added to the API address, such as `region=Seoul`. It must have the value type **Variable** in the API data so that a Combine can change it.
- **Combine function**: a saved set of controls that you drag into a layout.
:::

![Combine in the page editor](./pg-15-combine.png)

## Prepare an API data item

1. In the **Data editor** drag **API** onto the canvas.
2. Enter the **API Name** and the **URL**, and add a parameter in **Params**, for example key `region`.
3. Set the **Value Type** of this parameter to **Variable** (a fixed value cannot be changed by a Combine) and click **SEND** to test.
4. Click **SAVE**. See [API](../03-Load%20Data/03-API.md) for details.

## Create a Combine function step by step

1. In the page editor click **Combine** in the left menu. The **Combine List (Drag and drop)** panel opens.

![Combine list](./comb-01-list.png)

2. Click **Create Combine Function**.

![Create Combine Function](./comb-02-create-empty.png)

3. Type a **Combine Name** and choose the **Select Type**: **API** (or **UNION**; **Default** only creates a plain menu).
4. Under **Select Data** choose the API data item.
5. Click the **+** button under **API MENU**. A menu card appears. Choose its kind (**Dropdown**, **Tab**, **Date**, **Multi select** or **Text**) and fill in the fields below.
6. Click **Complete >**. The combine appears in the list. Drag it into a layout of the page.

![Combine placed in a layout](./comb-12-placed.png)

If you click **+** again you can add another menu card to the same Combine, for example a dropdown and a calendar for the same API.

## Fields that every menu card has

| Field | Meaning |
|---|---|
| **Name** | The label shown in the menu. |
| **Data Type** | Where the value goes: **Params**, **Headers** or **Body** of the API. |
| **Key Select** | The key that the control changes (only keys with value type **Variable** are listed). |
| **Data Select** | **Manual**: you type the **Value** (sent to the API) and the **Label** (shown to the viewer) for each option; click the gray row to add one. **Auto**: the values come from another data item. |
| gear icon | Opens the design settings of the control. |

## Dropdown

![Dropdown](./comb-03-create-dropdown.png)

The gear icon opens **Dropdown Menu Setting**.

![Dropdown style](./comb-04-dropdown-style.png)

| Setting | Meaning |
|---|---|
| **Same Settings** | Applies the same design to every menu of this Combine. |
| **MENU STYLE** | **Default**, **Transparency**, **White** or **Dark**. |
| **ARROW COLOR** | **Black**, **Gray** or **White**. |
| **BG COLOR**, **BORDER STYLE**, **BORDER WIDTH**, **BORDER COLOR**, **BORDER ROUND** | Background and border of the closed box. |
| **TEXT SIZE**, **TEXT STYLE**, **TEXT COLOR** | The text. Styles: Light, Regular, Bold, Black and their italic versions. |
| **DROPDOWN COLOR** and the border settings below it | The same for the opened list. |

## Tab

![Tab](./comb-05-tab.png)

![Tab style](./comb-06-tab-style.png)

- **MENU STYLE**: **Tab Style**, **Button Style** or **Line Style**.
- **TAB COLOR**: color of the **Active** and **Normal** tab.
- **TAB ROUND**: corner roundness (Top_L, Top_R, Bottom_R, Bottom_L). **TAB DISTANCE**: gap between tabs.
- **BORDER STYLE / WIDTH / COLOR**, **TEXT STYLE / COLOR / SIZE**: for both states.
- **ICON (24x24)** and **ICON POSITION**: an icon for each tab and where it sits (Left, Right, Top, Bottom).
- For **Line Style** you set **LINE STYLE**, **LINE WIDTH** and **LINE COLOR** instead of the tab colors.

## Date

![Date](./comb-07-date.png)

| Field | Meaning |
|---|---|
| **Date type** | **Second**, **Minute**, **Hour**, **Day**, **Month** or **Year**: what the viewer picks. |
| **Language** | Language of the calendar. |
| **Format** | How the date is sent, for example `dd/mm/yyyy`. Tick **Timestamp** to send a timestamp. |
| **Default date** | The date shown first. **Default date setting** and **Start/End setting** limit the choices. |
| **Custom date** | An advanced rule written as JSON for other dates. |

![Date style](./comb-08-date-style.png)

The design settings include **HIDE ICON**, **ICON COLOR**, **CALENDER BG COLOR**, **DOW COLOR** (weekday names), **DAY COLOR**, **ACTIVE COLOR** (selected day) and **TODAY COLOR**, besides background, border and text settings.

## Multi select

![Multi select](./comb-09-multi-select.png)

The viewer ticks several options. **Prefix**, **Suffix** and **Character join** decide how the chosen values are joined into one text, for example `'A','B'`. **Add Select All** adds an option that selects everything.

## Text

![Text](./comb-10-text.png)

A free text box. **Button usage** shows a button and **Button text** is its caption (for example **Search**); the value is sent when the viewer presses it.

## Edit or delete

Click the gear icon of a combine in the **Combine List** to edit it. In the edit window the delete button at the bottom removes it.

<iframe width="100%" height="640" src="https://www.youtube.com/embed/39EXX0toy4s?start=684" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
