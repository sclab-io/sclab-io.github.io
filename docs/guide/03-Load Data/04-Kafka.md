---
title: Kafka
tags:
  - DATA
  - Kafka
---

**Apache Kafka** is a system that moves a continuous stream of messages. If your company already publishes data to Kafka, SCLAB can read it in real time. This works in two steps: register the **Broker** (the Kafka server), then create **Data** from a topic.

## Step 1: Register the Kafka Broker

1. In the Data editor, drag **Kafka Broker** onto the board.
2. Fill in the form:

| Field | Meaning |
| --- | --- |
| **Kafka Broker Name** | A name you will recognize. |
| **Host** | The address and port of your Kafka server, for example `kafka.example.com:9092`. Click **Connect** to test. |
| **Connection tab** | **Client ID**, **Group ID**, **From Offset** (where to start reading: only new messages, or from the beginning), **Client Region**, reconnect and timeout settings. |
| **SSL / SASL tabs** | Certificates and login (user name and password) if your Kafka server requires them. |
| **Subscribe Topics** | The topics to read. Enter a **Topic** and a **Label**. |
| **View live topic data** | Pick a topic to watch the messages arrive. The status at the bottom shows whether the connection is online. |

3. Click **SAVE**. A Kafka broker hexagon appears.

![Kafka Broker setup](./data-07-kafka-broker.png)

## Step 2: Create Kafka Data

1. Drag **Kafka Data** onto the board.
2. Enter the **Kafka Data Name** (and a description), choose the **Kafka Broker** you registered and a **Topic**, then click **Connect**.
3. **Stack size** is how many of the latest messages to keep for display.
4. Use **Root path** to tell SCLAB where the list of values is inside each message, so that columns appear.
5. Click **SAVE**.

![Kafka data setup](./data-06-kafka-data.png)

:::note
Kafka messages should be JSON. Malformed addresses (such as `abc:9092` that cannot be resolved) are ignored instead of retried forever.
:::

## Kafka Data Flow

![Kafka Data flow](./Kafka.png)
