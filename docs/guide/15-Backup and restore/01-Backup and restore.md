---
title: Backup and restore
tags:
  - Backup
---

Save your site as a file (zip) and restore it later, or copy it to another site. Open it from **Settings** (gear icon) > **Backups**.

![Backup / Restore](./backup-01.png)

At the top right, switch between **Backup** and **Restore**.

## Back up

1. Click the **Backup** button.
2. Choose what to include in each tab: **Pages**, **Mobile pages**, **Data**, **Charts & Tables**, **Maps & 3D**, **Files**, **Embeds & API**, **AI**, **Site settings**. Charts, tables, maps, data and files used by the selected items are included automatically, so the restored result looks the same.
3. Use **Search by name** to find items, **Select all in list** to check everything shown, and **Clear this tab** to uncheck the tab.
4. Check **Include everything referenced by actions** if you also want the pages and items that actions point to.
5. Click **Back up selected** for a partial backup, or **Full backup** for the whole site.
6. Watch the **Progress log**. When it finishes, the zip file is downloaded and a line is added to **Backup / Restore history** (date, type, items, size, status).

## Restore

1. Click **Restore**.
2. Upload the backup file (.zip). The restore starts right away.
3. A **full backup** **overwrites all current data**. A **partial backup** is added next to your existing data.
   - When you restore a partial backup into the **same site**, an item that already exists in the site with the same ID is **overwritten with the backup contents** instead of being copied as "(restored)". This applies to pages, charts, tables, pivots, locations, maps, 3D scenes, embeds, API actions, combine functions, teams, AI agents, data (including its rows, threshold items, AI data and uploaded documents) and server settings (IoT servers, Kafka servers, vector DB settings, MCP servers and tool banks), together with the items that belong to them (for example the layout items of a page or the elements of a map).
   - Items that exist in the site but are not in the backup are left as they are, while anything that belongs to an overwritten item and is not in the backup is removed so the item matches the backup. Running IoT/Kafka connections pick up the restored settings like a normal edit, and an IoT/Kafka server keeps its existing history rows.
   - Items that no longer exist in the site (for example, deleted ones), or a restore into a different site, are created as new.
4. After a full restore, reopen the editor.

:::warning
A full restore replaces everything on the site. Make a backup of the current state first.
:::

:::tip Glossary
- **Partial backup**: only the items you selected.
- **Full backup**: the entire site.
:::
