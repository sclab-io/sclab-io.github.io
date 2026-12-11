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
4. After a full restore, reopen the editor.

:::warning
A full restore replaces everything on the site. Make a backup of the current state first.
:::

:::tip Glossary
- **Partial backup**: only the items you selected.
- **Full backup**: the entire site.
:::
