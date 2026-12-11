---
layout: post
title: Supported Excel Versions for Saving Files in .NET MAUI Spreadsheet | Syncfusion
description: Learn which workbook formats the Syncfusion .NET MAUI Spreadsheet can save, and which Excel versions can open them.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Supported Excel versions for saving files in .NET MAUI Spreadsheet

This page lists the formats that the [.NET MAUI Spreadsheet](https://www.syncfusion.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) can save, and the Excel versions that open those formats.

## Supported save formats

| Format | Extension | Opened by | Ribbon **Save As** | `SaveAsAsync` API | What is saved |
| --- | --- | --- | --- | --- | --- |
| Excel Workbook | `.xlsx` | Excel 2007 and later | Yes | Yes | The whole workbook |
| Comma-Separated Values | `.csv` | Any application that reads CSV | Yes | No | The active worksheet only |

Both formats are created on the device. The Spreadsheet does not use a server or a save service.

> **Note:** The "Opened by" column describes which Excel versions read each format in general. It is not a tested compatibility matrix. The MAUI Spreadsheet repository does not list tested Excel versions, so compatibility with a specific Excel release could not be verified.

The `.xls`, `.xlsm`, and `.xlsb` formats are not supported for saving.

## Compatibility information

* **Limits:** The `SaveAsAsync` API accepts a workbook of up to 50 MiB. Larger workbooks return `FileTooLarge`. The `.csv` export from the ribbon uses the same 50 MiB limit.
* **CSV output:** The `.csv` file contains the cell values of the active worksheet. Trailing empty cells in a row and trailing empty rows are left out, and each line ends with a carriage return and a line feed.
* **Save dialog:** Saving from the ribbon uses the native save dialog of the platform. See [Save Excel files from the ribbon](./ui-save-from-ribbon).

## Limitations

* The `SaveAsAsync` API always writes `.xlsx` data. It cannot write `.csv`. To save a `.csv` file, use the ribbon **Save As** command.
* A `.csv` file holds the active worksheet only. Other worksheets of the workbook are not saved.
* The repository does not describe which workbook features are lost when a workbook is saved as `.csv`. This behavior could not be verified.
* The repository lists checks of Save As on real devices as outstanding for Windows, Android, iOS, and Mac Catalyst.

## See also

* [Save Excel files from the ribbon](./ui-save-from-ribbon)
* [Save methods](./save-methods)
* [Supported Excel versions for opening files](../open-excel-files/supported-excel-versions)
