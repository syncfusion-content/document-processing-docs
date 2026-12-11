---
layout: post
title: Save Excel Files from the Ribbon in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to save a workbook as XLSX or CSV from the File tab of the ribbon in the Syncfusion .NET MAUI Spreadsheet.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Save Excel files from the ribbon in .NET MAUI Spreadsheet

The [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) lets users save the current workbook from the **File** tab of the ribbon. The **Save As** command offers two formats. After the user chooses a format, the platform shows its own save dialog so that the user can pick the destination.

## Save a workbook

1. Select the **File** tab in the ribbon. The **File Operations** group contains **New**, **Open**, **Save As**, and **Print**.

   ![File tab of the Spreadsheet ribbon with the File Operations group](../images/save-file-tab.png)

2. Select **Save As**. A drop-down menu lists the available formats. The ScreenTip of the command reads "Choose an Excel save format."

   ![Save As drop-down listing the two save formats](../images/save-as-dropdown.png)

3. Select a format from the menu.

   | Menu item | Format | Extension |
   | --- | --- | --- |
   | Microsoft Excel (.xlsx) | Excel Workbook | `.xlsx` |
   | Comma-separated values (.csv) | Comma-Separated Values | `.csv` |

4. The save dialog of the platform appears, with the workbook name set to **Workbook** and the extension of the chosen format. Choose the destination folder and confirm.

   ![Platform save dialog with the suggested file name Workbook.xlsx](../images/save-platform-dialog.png)

5. The Spreadsheet writes the file to the chosen destination.

If the user cancels the save dialog, no file is written and the workbook stays open as it was.

> **Note:** The **Save As** command is disabled until the Spreadsheet has finished loading. Its ScreenTip explains why the command is unavailable.

## How the save dialog works on each platform

| Platform | Save dialog |
| --- | --- |
| Windows | The Windows file save picker, filtered to the extension of the chosen format. If the user selects an existing file, the picker asks to replace it. |
| Android | The system "create document" picker (Storage Access Framework), with the file type of the chosen format. |
| iOS | The system document picker in export mode, which copies the file to the chosen location. |
| Mac Catalyst | The repository sends the workbook to native code on this platform, but the Mac Catalyst save dialog could not be verified in the source. Test the workflow on a Mac before you document or ship it. |

## Format behavior

* **`.xlsx`:** The Spreadsheet saves the whole workbook, with all of its worksheets.
* **`.csv`:** The Spreadsheet saves only the **active worksheet**, as comma-separated text. A value that contains a comma, a double quote, or a line break is enclosed in double quotes. Select the worksheet that you want to save before you choose this format.

Both formats are created on the device. The Spreadsheet does not use a server or a save service, so no network connection is needed.

## Notes

* The suggested file name is `Workbook` plus the extension of the chosen format. The Spreadsheet does not use the name of the file that was opened.
* The repository does not describe which workbook features, such as formatting and formulas, are kept when the active worksheet is saved as `.csv`. This behavior could not be verified.
* The repository states that checks of Save As on real devices are still outstanding on Windows, Android, iOS, and Mac Catalyst, including where each platform delivers the saved file.

## Save a workbook from code

To save without user interaction, use the `SaveAsAsync` method. See [Save methods](./save-methods).

## See also

* [Supported Excel versions for saving files](./supported-excel-versions)
* [Save methods](./save-methods)
* [Open Excel files from the ribbon](../open-excel-files/ui-open-from-ribbon)
* [Getting started](../getting-started)
