---
layout: post
title: Getting Started with JavaScript Spreadsheet in Oracle APEX | Syncfusion
description: Learn how to integrate the Syncfusion JavaScript Spreadsheet Editor into an Oracle APEX application using Page Designer.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Getting Started with JavaScript Spreadsheet in Oracle APEX

This guide explains how to integrate the Syncfusion® JavaScript Spreadsheet Editor into an Oracle APEX application using Page Designer. You can render an Excel-like worksheet, edit cells, and configure web services for importing and exporting Excel files without setting up a local JavaScript build environment.

## Prerequisites

Before getting started, ensure you have:

- An active Oracle APEX workspace with permission to create and edit applications.
- A valid Syncfusion® JavaScript license key (trial or licensed).
- Browser access to the Syncfusion CDN, or the equivalent JavaScript and CSS assets uploaded as Oracle APEX Static Application Files.

> **Note:** This example uses Syncfusion EJ2 latest version `36.1.30` and the Material theme. Use matching script and stylesheet versions. No local Node.js or npm installation is required.

## Create an Oracle APEX application and page

1. Sign in to your Oracle APEX workspace.
2. Open **App Builder** and `create a new application` option and enter the application name. example (Spreadsheet App), or import an existing application into this workspace.

   ![Oracle APEX App Builder with Create and Import options](./images/oracle-apex-app-builder.png)

3. Select **Create Page**, choose **Blank Page**, and enter `Spreadsheet` as the page name.

   ![Oracle APEX App Builder with create page](./images/oracle-apex-create_page.png)

4. click `Create the page` option and open it in **Page Designer**.

## Add Syncfusion® Spreadsheet resources

In **Page Designer**, select the **page node** in the left-side **Rendering** tree. On the right, open the **Page** properties panel:

Reference the required Syncfusion® JavaScript scripts and CSS stylesheets directly from the CDN by adding their URLs to the respective sections.

1. Expand **JavaScript** and enter the following in **File URLs**:

```text
https://cdn.syncfusion.com/ej2/{VERSION}/{PACKAGE_NAME}/dist/global/{PACKAGE_NAME}.min.js
```

2. In the same **Page** properties panel, expand **CSS** and enter the following in **File URLs**:

```text
https://cdn.syncfusion.com/ej2/{VERSION}/{PACKAGE_NAME}/styles/{THEME_NAME}.css
```

> **Note:** If your network restricts CDN access, upload the appropriate distribution files through **Shared Components > Static Application Files** and reference them using `#APP_FILES#` instead. Ensure the chosen files are from the same EJ2 version.

![Oracle APEX Static Content region with Spreadsheet container](./images/oracle-apex-spreadsheet-region-code.png)

## Create a Spreadsheet region

1. In the left-side **Rendering** tree, expand **Components**.
2. Right click **Body**, select `create a region` option.
![Oracle APEX Static Content region with Spreadsheet container](./images/oracle-apex-create-region.png)
3. In the right-side region properties, Type **Name** to `Spreadsheet` (or descriptive name) and **select** to **Static Content** based on need.
4. Under **Source > HTML Code**, enter:

```html
<div id="spreadsheet" style="width:100%;height:600px;"></div>
```

The `spreadsheet` element is the target where the JavaScript control will be rendered. The region name is customizable; the HTML element ID must match the selector used in JavaScript.

## Register the Syncfusion® license key

Select the **page node**, then expand **JavaScript**. In **Execute when Page Loads**, register your license key before initializing the Spreadsheet:

```javascript
ej.base.registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the valid license key generated for your Syncfusion version and edition. See [JavaScript license registration](https://ej2.syncfusion.com/javascript/documentation/licensing/license-key-registration).

## Initialize the Spreadsheet Editor

In the same **JavaScript > Execute when Page Loads** property, after license registration, add the following code:

```javascript
var spreadsheet = new ej.spreadsheet.Spreadsheet({
    height: '600px',
    width: '100%',
    showRibbon: true,
    showFormulaBar: true,
    openUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/open',
    saveUrl: 'https://document.syncfusion.com/web-services/spreadsheet-editor/api/spreadsheet/save',
});

spreadsheet.appendTo('#spreadsheet');
```

> **Note:** The `openUrl` and `saveUrl` endpoints shown above are public demonstration services. They are suitable only for nonconfidential testing. For production, host your own compatible import/export services and replace these URLs. Opening an existing Excel workbook and exporting to Excel require server-side conversion; editing worksheet cells does not.

## Run the application

Once the Spreadsheet configuration is complete, click Save in Oracle APEX Page Designer, then click the Run Page button (▶) at the top of the workspace. The Syncfusion® JavaScript Spreadsheet Editor will be rendered in the Oracle APEX application page, as shown below.

![Rendered spreadsheet in browser](./images/oracle-apex-spreadsheet-output.png)

## Open and save Excel files

To test import, select **File > Open**, choose a nonconfidential `.xlsx` workbook, and verify that the workbook loads. To test export, edit a cell and select **File > Save As > Microsoft Excel (.xlsx)**. Open the downloaded workbook to verify the change.

These actions depend on the configured web service endpoints being reachable and accepting requests from the APEX application's origin. Displaying the Open or Save As menu alone does not confirm successful import or export.

For a self-hosted service, see the [Syncfusion Spreadsheet WebServices examples](https://github.com/SyncfusionExamples/EJ2-Spreadsheet-WebServices/).

## Troubleshooting

| Issue | Resolution |
|---|---|
| Spreadsheet does not appear | Verify that the region contains `id="spreadsheet"`, the JavaScript library loads, and initialization runs after the page is ready. |
| `ej is not defined` | Check the JavaScript File URL, browser network requests, and CDN access. |
| Spreadsheet appears without correct styling | Check the CSS File URL and confirm the CSS version matches the JavaScript version. |
| License warning | Register a valid key before creating the component. |
| Excel file does not open | Verify `openUrl`, service availability, browser network errors, and cross-origin request permissions. |
| Save As does not download a file | Verify `saveUrl`, service response, and browser network errors. |

## See also

- [JavaScript Spreadsheet Open and Save](https://ej2.syncfusion.com/javascript/documentation/spreadsheet/open-save/)
- [Syncfusion JavaScript license registration](https://ej2.syncfusion.com/javascript/documentation/licensing/license-key-registration)
- [Syncfusion Spreadsheet WebServices examples](https://github.com/SyncfusionExamples/EJ2-Spreadsheet-WebServices/)
- [Oracle APEX Static Application Files](https://docs.oracle.com/en/database/oracle/apex/23.1/htmdb/managing-static-application-files.html)
