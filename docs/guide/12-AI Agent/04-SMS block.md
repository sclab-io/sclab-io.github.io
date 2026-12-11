---
title: SMS block
tags:
  - AI Agent
  - SMS
---


The **SMS** block (in **Deliver Blocks**) sends a text message with the result of your workflow. You can choose between two sending companies, **NHN Cloud** and **Twilio**.

![SMS block](./ai-09-sms.png)

## Settings

| Field | Meaning |
|---|---|
| **Provider** | **NHN Cloud** or **Twilio**. |
| **Recipients** | Phone numbers, for example `010-1234-5678` or `+821012345678`. Type a number and add it; add as many as you need. |
| **Sender number** | The number shown as the sender. Leave empty to use the provider's default number. The number must be registered with the provider. |
| **Title (LMS)** | The title of a long message. |
| **Message** | The text. Use the **V** button or `{{name}}` to insert variables and results of earlier blocks. With NHN Cloud, a message over 90 bytes (45 Korean characters) is sent automatically as a long message (LMS). |
| **Max recipients for this block** | A safety limit on the number of recipients. |
| **Treat the block as failed if any message fails** | Tick it if one failed message should mark the whole block as failed. |

## Provider credentials and send limits

Under **Provider credentials (site owner)** the site owner enters the keys issued by the provider. The keys are stored encrypted on the server and are never shown again. If you leave them empty, the server's default settings are used.

| Provider | Credentials |
|---|---|
| **NHN Cloud** | **App Key**, **Secret Key**, **Sender number** |
| **Twilio** | **Account SID**, **Authentication** (for example **Auth Token**), **Auth Token**, **Sender number**, **Messaging Service SID** (optional) |

![Twilio settings](./ai-12-sms-twilio.png)

**Send limits (cost protection)** prevent runaway costs:

- **Max recipients per send**
- **Min. interval per number (sec, 0 = off)**
- **Site daily limit (messages / 24h, 0 = off)**
- **Default country code (e.g. 82)**, added to numbers that do not start with one

![SMS credentials and limits](./ai-14-sms-credentials.png)

Click **Save credentials and limits** to save them.

:::warning
Keys are secrets. Never paste them into a page, a chat or a screenshot. Sending SMS costs money with your provider, so set the send limits.
:::
