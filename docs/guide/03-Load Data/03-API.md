---
title: API
tags:
  - DATA
  - API
---


![Add API data](./data-02-api.png)

Fields in the **API** window:

| Field | Meaning |
| --- | --- |
| **API Name** | A name you will recognize in the data list. |
| **Use polling type / interval** | *No use polling* loads the data once. Choose a polling option and the number of minutes to **reload the data automatically** on a schedule. |
| **GET / POST... + URL** | The method and the web address of the API. Click **SEND** to test it. |
| **Params / Headers / Body / Setting** | Extra values sent with the request: query parameters, headers (for example an authorization token), a body for POST, and advanced settings. See *Variable Types* below. |
| **Pretty / Raw** | The answer received from the API, formatted or as plain text. |
| **Root path** (right) | Tells SCLAB which part of the answer is the list of rows. See the steps below. |

- If you drag and drop the API icon, a pop-up window will appear as shown above.
- Enter the API name, enter the API address next to GET, and click Send.
- Detailed data appears on the Pretty side below.
- If the desired data type does not appear on the right, find the Root and Path of the desired data under Pretty, enter it, and click the A-shaped button. Click the arrow button next to the left number under Pretty and find the root name of the upper level containing the desired data. And find the necessary detailed data in which part under the upper root name. Enter 'Root name' and 'path name' corresponding to the right Root path column and click the A-shaped button. You can see that additional data paths and labels are entered.
- You can select the polling cycle in minutes. No polling means fetching data only once.
- If you enter the API name and press SAVE, you can see that API data is generated and one more turquoise hexagon is created.
<br/><br/>

## Variable Types
- "FIXED" is used for values that do not change and are only used on the server side when calling the API. The client side cannot access these values, making it suitable for secure values such as keys.
- "Variable" is used for data in variable format, and its value can be changed using action functions.
- "Current Location" represents the current location value.
- "Map Location" retrieves the coordinates of the center of the map to load data.
- "Date" represents a date value and can be used to generate values.

### Date Format
- Dates can be formatted as YYYY-MM or any other date format, and the API will be called with the corresponding date.
- JSON format allows for more diverse date formats.

~~~json
{
  "format": "YYYY-MM",
  "add": {
    "days": 1
  },
  "startOf": "day"
}
~~~

| Key | Format  | Required | Description                          |
|--- |---------|:--------:|--------------------------------------|
| format | String  |    Y     | \{"format": "YYYY-MM-DD"\} Date format |
| add | Object  |    N     | \{"days": -1\} -> Yesterday                  |
| startOf | String  |    N     | \{"startOf": "month"\} -> Start of the month |
| endOf | String |    N     | \{"endOf": "month"\} -> End of the month |
| utc | Boolean |    N     | Use UTC  |

#### supported add types
| Key          | Description |
|--------------|-------------|
| years        | year        |
| quarters     | quarter          |
| months       | month           |
| weeks        | week           |
| days         | day           |
| hours        | hour          |
| minutes      | minute           |
| seconds      | second           |
| milliseconds | millisecond   |

#### supported startOf, endOf types
| Key    | Description |
|--------|-------------|
| year   | year        |
| quarter | quarter          |
| month  | month           |
| week   | week           |
| day    | day           |
| hour   | hour          |
| minute | minute           |
| second | second           |
| millisecond | millisecond   |

#### Date Format Samples
~~~
// Yesterday 
{"format": "YYYY-MM-DD", "add": {"days": -1}}
// Tomorrow
{"format": "YYYY-MM-DD", "add": {"days": 1}}
// 1 month ago
{"format": "YYYY-MM-DD", "add": {"months": -1}}
~~~

<iframe width="100%" height="640" src="https://www.youtube.com/embed/39EXX0toy4s" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<br/><br/>

## API Data Flow
![API Data flow](./API.png)