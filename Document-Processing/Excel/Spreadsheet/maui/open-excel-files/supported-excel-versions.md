---
layout: post
title: Supported Excel Versions for Opening Files in .NET MAUI Spreadsheet | Syncfusion
description: Learn which workbook formats the Syncfusion .NET MAUI Spreadsheet can open, and the known limitations.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Supported Excel versions for opening files in .NET MAUI Spreadsheet

This page lists the workbook formats that the [.NET MAUI Spreadsheet](https://www.syncfusion.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) can open, the Excel versions that create those formats, and the known limitations.

## Supported workbook formats

| Format | Extension | Created by | Opened from the ribbon | Opened by `OpenAsync` |
| --- | --- | --- | --- | --- |
| Excel Workbook | `.xlsx` | Excel 2007 and later | Yes | Yes |
| Comma-Separated Values | `.csv` | Any application | Yes | Yes |

Both formats are read on the device. The Spreadsheet does not use a server or an open service.

> **Note:** The "Created by" column names the Excel versions that produce each format. It is not a tested compatibility matrix. The MAUI Spreadsheet repository does not list tested Excel versions, so compatibility with a specific Excel release could not be verified.

## Formats offered by the ribbon picker

The **Open** command in the **File** tab shows the same two types on every platform.

| Platform | Types shown |
| --- | --- |
| Windows | `.xlsx`, `.csv` |
| Android | `.xlsx`, `.csv` |
| iOS | `.xlsx`, `.csv` |
| Mac Catalyst | `.xlsx`, `.csv` |

See [Open Excel files from the ribbon](./ui-open-from-ribbon) for the workflow.

## Compatibility information

* **File size:** A workbook can be at most 10 MiB. Empty files and larger files are rejected.
* **CSV files:** A `.csv` file opens as one worksheet named **Sheet1**. The file can have at most 1,048,576 rows and 16,384 columns. Fields in double quotes, doubled quotes inside a field, and a leading byte order mark are handled. The repository does not describe how the Spreadsheet treats numbers, dates, or other delimiters in a `.csv` file, so that behavior could not be verified.
* **XLSX files:** The Spreadsheet reads `.xlsx` files with its built-in client path. The repository does not list the workbook features that an opened `.xlsx` file keeps, so that behavior could not be verified.

## Limitations

* The `.xls`, `.xlsm`, and `.xlsb` formats are not supported. In Excel, save the workbook as `.xlsx` or `.csv`, and then open it.
* `OpenAsync` returns the `FEATURE_DISABLED` result code for `.xls` and `.xlsm` files, and the `UnsupportedFileType` result code for `.xlsb` files. Any other extension throws an `ArgumentException`.
* The repository lists password-protected and damaged files as cases that still need live validation, so the behavior for those files could not be verified.
* The repository lists checks of the native file picker on real devices as outstanding for Windows, Android, iOS, and Mac Catalyst.

## See also

* [Open Excel files from the ribbon](./ui-open-from-ribbon)
* [Open methods](./open-methods)
* [Supported Excel versions for saving files](../save-excel-files/supported-excel-versions)
