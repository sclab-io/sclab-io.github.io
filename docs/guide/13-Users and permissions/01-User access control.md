---
title: Users and permissions
tags:
  - User
  - Permission
---

Decide **who can open which page, mobile page and data**. Open the **User List** icon in the top menu (a person icon). The left side has three screens: **User Access Control**, **Team Access Control** and **Guest Access Control**.

## How permissions are combined

:::info
**Final permission = Member + Team (including parent teams) + Guest permissions.**
A person can see everything allowed by any of these three. The same notice is shown at the top of each screen (**How are access permissions applied?**).
:::

## User Access Control (members)

![User list](./user-01-list.png)

- **+ User Add**: add a member by email. An invitation email is sent; when the person accepts, they are registered as a user.
- **User Uploads**: add many users at once from a file. The result shows how many succeeded or failed.
- **+ Add Variable**: add a custom user variable (for example a department name) that pages can use to show different data per user.
- **New member site page access**: choose the default pages given automatically to people who sign in for the first time with SNS/SSO. A private site does not open without page permission, so select the pages to open.
- Click a row's key icon to set that member's access.

## Team Access Control

Group members into **teams** and give the permission once to the team. Click **+ Add** to create a team; teams can have parent teams and inherit their permissions.

![Team list](./user-02-team.png)

## Guest Access Control

**Guest** means a visitor who is not signed in. Check the pages, mobile pages and data a guest may see, then click **OK**.

![Guest access control](./user-03-guest.png)

## Publish permissions only

Permission changes apply to the live site after you click **Publish permissions only** at the bottom left. Use it when you changed only permissions and do not want to publish page changes.

:::tip Glossary
- **Member**: a person with an account who signs in.
- **Guest**: a visitor without signing in.
- **Team**: a named group of members sharing permissions.
:::
