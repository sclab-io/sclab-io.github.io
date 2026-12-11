---
title: SCLAB Agent
tags:
  - DATA
  - API
  - IOT
  - Agent
---

The **SCLAB Agent** is a small program that you install next to your own database. It lets SCLAB read your data safely, without opening your database to the internet.

:::tip Glossary
- **Agent**: a helper program running inside your network.
- **SQL**: the language used to ask a database for data.
- **Server Host / Key**: the address of the agent and the secret key that proves SCLAB may talk to it.
:::

## Register an agent step by step

1. Install the agent (see **Agent installation** below) and note its host address and key.
2. In the top menu of the editor click **Data Agent**. The **Agent List** opens.

![Agent List](./agent-01-list.png)

3. Click **+ Add**. The **Add Agent** window opens.

![Add Agent](./agent-02-add.png)

4. Enter the **Agent Name**, the **Server Host** and the **Key**, then click **Save**.
5. To use the agent, open the **Data editor**, add an **Agent** data item (see [Data editor](./00-Data%20editor%20overview.md)), choose the agent and write the SQL query. The result is used like any other data.

The page also has a **Developer Documentation** link with the technical details.

## Features

- You can retrieve data from the customer's database using SQL queries through scraping.
- Even if you're not familiar with SQL, it's easy to use through AI assistance.
- It can connect to various data sources such as MySQL, Postgres, SQL Server, SAP HANA, ORACLE, Trino, ODBC, ALTIBASE, Snowflake, Databricks and more.

![SCLAB Agent](./supportdb.png)

- You can periodically execute SQL and retrieve data using the MQTT protocol.
- It is secure because it communicates using the HTTPS protocol.
- The source code is open, allowing for direct customization.
- [https://github.com/sclab-io/sclab-agent](https://github.com/sclab-io/sclab-agent)

## Agent installation

- It can be easily installed using Docker.
- [https://hub.docker.com/r/sclabio/sclab-agent](https://hub.docker.com/r/sclabio/sclab-agent)

## SCLAB Agent Data Flow

![SCLAB Agent Data Flow](./Agent.png)
