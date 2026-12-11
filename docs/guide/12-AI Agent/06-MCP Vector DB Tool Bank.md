---
title: MCP, Vector DB, Tool Bank and Vision
tags:
  - AI Agent
  - MCP
---


These four screens of the **AI Agent** menu set up connections that agents can use. All of them are for the site owner or an administrator. Keep access keys secret.

## MCP

**MCP** (Model Context Protocol) is a standard way to let the AI use tools of another service, such as search or a calendar.

![MCP](./ai-16-mcp.png)

1. Click **+ Add new MCP server**.
2. Fill in **MCP server name**, **Remote URL** (the address of the MCP server) and, if needed, the **Authorization token (Optional)**.
3. Click **OK >**. The server can then be used by agents in **Agent mode** (see the **LLM** block).

![Add MCP server](./ai-20-mcp-add.png)

## Vector DB

A **vector database** stores your documents so that the AI can search them by meaning. It is used by the **Vector DB Search** and **Vector DB Save** blocks.

![Vector DB](./ai-17-vector-db.png)

1. Click **+ Add vector DB**.
2. Enter a **Configuration name**, choose the **Provider** (**Qdrant**, **OpenSearch**, **Elasticsearch**, **Pinecone**, **Weaviate**, **Milvus**, **Chroma** or **pgvector**), the **URL** and the **API key (Optional)**.
3. Tick **Set as site default** to use it automatically.
4. Click **Test connection** and then **OK >**.

![Add vector DB](./ai-21-vector-db-add.png)

## Tool Bank

A **Tool Bank** is a searchable collection of tools that agents can pick from. The tools are indexed with an embedding model.

![Tool Bank](./ai-18-tool-bank.png)

1. Click **+ Add Tool Bank**.
2. Enter a **Tool Bank Name**, choose the **Embed Model** (for example **text-embedding-3-small**) and the **Vector DB provider** it uses.
3. Click **OK >**. Changing the model or the vector DB later rebuilds the index automatically.

![Add Tool Bank](./ai-22-tool-bank-add.png)

## SCLAB Vision

**SCLAB Vision** is a server that analyzes cameras (CCTV). After you register a server with **+ Add server**, you can choose the cameras of each server in the **CCTV** item of the page editor ([CCTV](../07-Page%20editor%20interface/13-CCTV.md)).

![SCLAB Vision](./ai-19-vision.png)
