---
layout: post
title: Open Excel Files from the Ribbon in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to open an Excel or CSV workbook from the File tab of the ribbon in the Syncfusion .NET MAUI Spreadsheet, and what to expect after the file opens.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Open Excel files from the ribbon in .NET MAUI Spreadsheet

The [.NET MAUI Spreadsheet](https://www.syncfusion.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) lets users open a workbook from the **File** tab of the ribbon. The **Open** command starts the file picker of the operating system. After the user chooses a file, the Spreadsheet replaces the current workbook with the chosen one.

## Open a workbook

1. Select the **File** tab in the ribbon. The **File Operations** group contains four commands: **New**, **Open**, **Save As**, and **Print**.

   ![File tab of the Spreadsheet ribbon with the File Operations group](../images/open-file-tab.png)

2. Select **Open**. The ScreenTip of the command reads "Choose an Excel workbook to open."

   ![Open command in the File Operations group](../images/open-ribbon-command.png)

3. The file picker of the platform appears. Browse to the folder that contains the workbook and select an `.xlsx` or `.csv` file.

   ![Platform file picker showing supported workbook files](../images/open-file-picker.png)

4. Confirm the selection. The Spreadsheet reads the file and shows its data in place of the previous workbook.

   ![Workbook displayed in the Spreadsheet after opening](../images/open-workbook-loaded.png)

If the user closes the picker without choosing a file, nothing changes and the current workbook stays open.

> **Note:** The **Open** command is disabled until the Spreadsheet has finished loading. Its ScreenTip explains why the command is unavailable.

## Supported file types in the picker

The Spreadsheet opens two file types: Excel Workbook (`.xlsx`) and Comma-Separated Values (`.csv`). The file picker filters the list to these types. The filter depends on the platform.

| Platform | Types shown in the picker |
| --- | --- |
| Windows | `.xlsx`, `.csv` |
| Android | Excel Workbook (`.xlsx`), CSV |
| iOS | Excel Workbook (`.xlsx`), CSV |
| Mac Catalyst | Excel Workbook (`.xlsx`), CSV |

For more details, see [Supported Excel versions](./supported-excel-versions).

## What happens after the file opens

* The opened workbook replaces the workbook that was loaded before. The ribbon, formula bar, and sheet tabs update to show the new workbook.
* An `.xlsx` file keeps its worksheets.
* A `.csv` file opens as a workbook that has one worksheet named **Sheet1**.
* The Spreadsheet reads both file types on the device. No network connection or server is needed.

## Limits and notes

* The maximum file size is 10 MiB. Empty files are rejected.
* A `.csv` file can have at most 1,048,576 rows and 16,384 columns. A larger file is not opened.
* If the picker cannot read the selected file, or the file is too large or invalid, the workbook is not opened and the current workbook is kept. The text of the message that appears on screen could not be verified from the MAUI Spreadsheet repository.
* The repository states that checks of the native file picker on real devices are still outstanding on Windows, Android, iOS, and Mac Catalyst. Test the workflow on each platform that you ship to.

## Open a workbook from code

To open a workbook without user interaction, use the `OpenAsync` method. See [Open methods](./open-methods).

## See also

* [Supported Excel versions](./supported-excel-versions)
* [Open methods](./open-methods)
* [Save Excel files from the ribbon](../save-excel-files/ui-save-from-ribbon)
* [Getting started](../getting-started)
