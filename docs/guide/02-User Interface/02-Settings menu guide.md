---
title: Settings menu guide
tags:
  - UI
---

Click the **gear icon** at the top right of the editor to open the Setting menu. The top of the menu shows your name and email.

![Setting menu](./ui-03-settings-menu.png)

| Menu | What it does |
| --- | --- |
| **Account Settings** | Change your name and password, or request account deletion. |
| **Logout** | Sign out. |
| **Contact** | Opens an email to the SCLAB team. |
| **Manual** | Opens this documentation in a new tab. |
| **Content Info** | Edit the title, description and image of the current content. |
| **Change theme** | Switch to a different theme. |
| **Login settings** | Design the login screen visitors see on your private content. |
| **White labeling** | Replace the SCLAB logo, favicon and title with your own. |
| **Backups** | Back up your whole content to a file and restore it later. See [Backup and restore](../15-Backup%20and%20restore/01-Backup%20and%20restore.md). |
| **Usage history** | A log table of who logged in, published, or changed what, with date and IP. |
| **File Library** | Every image and file uploaded to this content. |
| **Setting site variables** | Values (text, UUID, JWT tokens) that you can reuse in several places. |
| **Language change** | Switch the screen language of SCLAB Studio. |

## Account Settings

![Account Settings](./ui-05-account-settings.png)

- **Name**: the name shown for you. Edit it and click **OK**.
- **E-mail**: your login email (read only).
- **Change password**: opens the password change form.
- **Account deletion request**: asks the SCLAB team to delete your account.

## Content Info

![Content Info](./ui-06-content-info.png)

- Click **Upload** to set the content's representative image. It appears on the content card and when the link is shared.
- Edit the **Content Title** and **Content Information**, then click **OK**.
- **Applied theme content** shows the theme in use. **Change theme** lets you pick another one.
- **Request to remove content** sends a deletion request to the SCLAB manager. After the content is removed, its data cannot be recovered.

:::caution
If you change the theme, **all current data of the content is deleted**. Make a [backup](../15-Backup%20and%20restore/01-Backup%20and%20restore.md) first.
:::

## Change theme

![Change theme](./ui-11-change-theme.png)

A theme is a ready-made content. Choose one from the list and click **OK**. As the warning says, the current data is replaced.

## Login settings

If your content is **Private**, visitors must log in. Here you design that login screen. The preview on the right changes as you edit.

![Login settings](./ui-07-login-settings.png)

- **Background color / Background image / Image full method**: the page background. *Auto*, *Cover* and *Contain* decide how the image fills the screen.
- **Logo image**: a logo shown above the login box.
- **Login position**: *Center*, *Left* or *Right*.
- **Login theme**: *White*, *Dark* or *Clean* box design.
- **Text 1 / Text 2 (and colors)**: the big title and subtitle.
- **Button color / Button text color**: the Login button.
- **Login type**: how visitors can sign in: *ID / PW*, *Kakao*, *Google*, or *External SSO* (Keycloak, LDAP, OpenSSO, Kerberos) for company accounts.

Click **Save and publish permissions only** to apply the login screen without publishing the whole content, or **OK** to close.

## White labeling

Replace the SCLAB branding with your own.

![White labeling](./ui-08-white-labeling.png)

- **Logo**: a PNG up to 4069 KB, shown up to 140 x 36 pixels.
- **Favicon**: the small icon in the browser tab (.ico, .gif or .png up to 256 KB, 16 x 16).
- **Site Title**: the title shown in the browser tab and the editor.
- **Domain**: your own address. Changing the domain requires the *White Labeling* option on the Payment page. Contact contact@sclab.io.

## Usage history

A log table of what happened in your content: logins and logouts, publishing, and changes to data, pages, maps, layouts and 3D scenes. Search by **User Name**, pick a type from the drop-down (for example Login or Publish), and choose a date range.

![Usage history](./ui-12-usage-history.png)

## File Library

All images and files uploaded to this content are listed here. You can search by name or type, sort the list, and see the **storage usage**.

![File Library](./ui-09-file-library.png)

- Click a file to see its details and press **Check usage** to find out where it is used (pages, data sources, maps and so on).
- **Delete unused files** scans for files that are not used anywhere and lets you remove them to free storage. Deleted files cannot be recovered.

## Site variables

Site variables are values that you define once and use in several places, for example an API key that many data sources need.

![Site variables](./ui-10-site-variables.png)

1. Click **+ Add Variable**.
2. Enter a **Variable Name** and choose the **Type**: *Text*, *UUID*, or *Generate JWT Token*.
3. For *Text*, type the **Value**. For a *JWT token*, enter the **Key**, the **Secret Key**, the **Algorithm**, and add **Payload** entries.
4. Click **OK**.

:::caution
Do not share screenshots that contain secret keys.
:::
