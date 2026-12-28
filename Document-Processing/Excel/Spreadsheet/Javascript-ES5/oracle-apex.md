---
layout: post
title: JavaScript Spreadsheet Integration with Oracle APEX | Syncfusion
description: Learn how to integrate the Syncfusion JavaScript Spreadsheet Editor into an Oracle APEX application using Page Designer.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Getting Started with JavaScript Spreadsheet in Oracle APEX

This guide explains how to integrate the Syncfusion® JavaScript Spreadsheet Editor into an Oracle APEX application using Page Designer. You can render an Excel-like worksheet, edit cells, and open and save Excel files within your Oracle APEX application without setting up a local JavaScript build environment.

## Prerequisites

Before getting started, ensure you have:

- An active Oracle APEX workspace with permission to create and edit applications.
- A valid [Syncfusion license key](https://help.syncfusion.com/document-processing/licensing/overview) (licensed or trial).

> **Note:** The example was validated with Syncfusion latest version(36.1.30) and the Tailwind3 theme. No local Node.js or npm installation is required.

## Create an Oracle APEX application and page

1. Sign in to your [Oracle APEX workspace](https://www.oracle.com/apex/).
2. Select **App Builder** and click **Create** option to create a new application and enter application name (for example, `Spreadsheet Application`), or select **Import** to import an existing application into the workspace.

   ![Oracle APEX App Builder with Create and Import options](./images/oracle-apex-app-builder.png)
   
3. Open the application and select **Create Page**.

   ![Oracle APEX App Builder with create page](./images/oracle-apex-create_page.png)


4. Choose **Blank Page**, enter a page name (for example, `Syncfusion Spreadsheet`), and click **Next**.
5. Now, Open the newly created page in **Page Designer**.

## Add Syncfusion® Spreadsheet resources

You can generate the required Spreadsheet JavaScript and CSS resources using the **Syncfusion® Custom Resource Generator (CRG)** and add them as local resources to your Oracle APEX application.

This allows the application to load the required resources locally without depending on external access, ensuring better control over resource availability and version management.

### Using local resources from CRG

Using local resources allows your Oracle APEX application to load the required JavaScript and CSS files directly from the application without relying on external access. This provides better control over resource availability and version management.

#### Generate the Spreadsheet resources

1. Open the [Syncfusion Custom Resource Generator](https://crg.syncfusion.com).
2. Search for **Spreadsheet** and select the component.
3. Under **Select Themes**, choose your preferred theme.
4. Choose the required spreadsheet version (for example, `36.1.30` latest version) and enable **Minified** for a smaller production bundle.
5. Click **Download**.

![Generate Spreadsheet resources in Syncfusion CRG](./images/oracle-apex-crg-generate.png)

6. Enter the requested file name and email address, and click **Generate**.

7. Use the download link sent to your email, then extract the ZIP package. Locate the generated JavaScript and CSS files. Keep the generated `import.json` file if you want to reuse the CRG settings later.

#### Upload the generated files to Oracle APEX

1. In **App Builder**, open your application dashboard.

2. Select **Shared Components**.

![Shared components in Application](./images/oracle-apex-shared-components.png)

3. Under **Files and Reports** section, select **Static Application Files**.

![Static Application Files](./images/oracle-apex-static-applications.png)

4. Click **Create File**.

5. Enter `js` in **Directory**, upload the generated JavaScript file in the **Content** section. For example, the generated filename might be `ej2-spreadsheet.min.js`.

6. click **Create and Create Another**

7. Enter `css` in **Directory**, upload the generated stylesheet (for example, `tailwind3.css`), and click **Create**.

 ![Upload CRG resources to Static Application Files](./images/oracle-apex-static-files.png)

8. On the Static Application Files list, check the **Reference** value for each uploaded file.

 ![Static Application Files list](./images/oracle-apex-static-files-list.png)

> **Note:** Copy the exact **Reference** values from Static Application Files. The `#APP_FILES#` substitution string points to files associated with the current application. If the files were uploaded without `js` or `css` directories, omit those directory names from the references.

#### Reference the local resources in Page Designer

You can click your application and select your project page (example, Syncfusion Spreadsheet) in report tab, Inside **Page Designer**, the select the **page node** in the left-side panel **Rendering** tab. The **Page** properties panel appears on the right side panel.

1. Expand **JavaScript** and enter the generated script's reference in **File URLs**. For example:

```text
#APP_FILES#js/ej2-spreadsheet.js
```

![Configure local JavaScript in Oracle APEX](./images/oracle-apex-local-javascript.png)

2. In the same panel, expand **CSS** and enter the generated stylesheet's reference in **File URLs**. For example:

```text
#APP_FILES#css/tailwind3#MIN#.css
```

![Configure local CSS in Oracle APEX](./images/oracle-apex-local-styles.png)

### Using CDN resources

Alternatively, if your network allows CDN access, you can reference Syncfusion® JavaScript and CSS files directly from the CDN without uploading local files.

In the left-side panel, select the **page node** under the **Rendering** tab. The **Page** properties will appear in the right-side panel.

1. Under **JavaScript > File URLs**, add:

```text
https://cdn.syncfusion.com/ej2/{VERSION}/{PACKAGE_NAME}/dist/global/{PACKAGE_NAME}.min.js
```

2. Under **CSS > File URLs**, add:

```text
https://cdn.syncfusion.com/ej2/{VERSION}/{PACKAGE_NAME}/styles/{THEME_NAME}.css
```

## Create a Spreadsheet region

1. In the left-side panel **Rendering** tab, expand **Components** tree.
2. Right-click **Body** and select **Create Region**.

![Oracle APEX Static Content region with Spreadsheet container](./images/oracle-apex-create-region.png)

3. In the right-side panel region properties, enter region ** Name** `Spreadsheet` (or another descriptive name) and choose **Static Content** for **Type**.

4. Under **Source > HTML Code**, enter:

```html
<div id="spreadsheet"></div>
```

The region name can be customized. The HTML element ID `spreadsheet` must match the selector used in the initialization code.

## Register the Syncfusion® license key

Select the **page node** and expand **JavaScript**. In **Execute when Page Loads**, register the license key before initializing the Spreadsheet:

```javascript
ej.base.registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the valid key for your selected Syncfusion version and edition. For details, see [JavaScript license registration](https://ej2.syncfusion.com/javascript/documentation/licensing/license-key-registration).

## Initialize the Spreadsheet Editor

In the same **JavaScript > Execute when Page Loads** field, add the following code after the license registration statement:

```javascript
ej.base.registerLicense('YOUR_LICENSE_KEY');

var spreadsheet = new ej.spreadsheet.Spreadsheet({
    height: '600px',
    width: '100%'
});

spreadsheet.appendTo('#spreadsheet');
```

![Configure Spreadsheet Code in Oracle APEX](./images/oracle-apex-local-resources.png)

## Run the application

Once the Spreadsheet configuration is complete, click **Save** in Oracle APEX Page Designer, then click the **Run Page** button (▶) at the top of the workspace. The Syncfusion® JavaScript Spreadsheet Editor will be rendered in the Oracle APEX application page, as shown below.

![Rendered spreadsheet in browser](./images/oracle-apex-spreadsheet-output.png)

## Troubleshooting

| Issue | Resolution |
|---|---|
| Spreadsheet does not appear | Verify the `spreadsheet` HTML element exists and the JavaScript initialization runs after page content is available. |
| JavaScript file returns `404` | Check the exact filename, directory, and **Reference** value in Static Application Files. |
| Script blocked because its MIME type is `text/html` | The file URL may be returning an HTML error page instead of JavaScript; correct the path. |
| `ej is not defined` | Confirm that the CRG script loads successfully and that the generated bundle includes Spreadsheet. |
| Spreadsheet styling is missing | Verify the CSS reference and any required font/image assets. |

## See also

* [Getting Started](./getting-started)
* [Syncfusion Custom Resource Generator](https://ej2.syncfusion.com/javascript/documentation/common/custom-resource-generator)
* [Open Excel Files](./open-excel-file/pure-client-side)
* [Save Excel FIles](./open-excel-file/server-side-processing)
* [Oracle APEX Static Application Files](https://docs.oracle.com/en/database/oracle/apex/26.1/htmdb/managing-static-application-files-in-the-database.html)
