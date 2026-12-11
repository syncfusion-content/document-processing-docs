---
layout: post
title: Freeze Pane Limitations in .NET MAUI Spreadsheet | Syncfusion
description: Learn about the limitations of freezing panes, rows, and columns in the Syncfusion .NET MAUI Spreadsheet.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Freeze pane limitations in .NET MAUI Spreadsheet

This page lists the restrictions that apply to **Freeze Panes**, **Freeze Rows**, and **Freeze Columns** in the [.NET MAUI Spreadsheet](https://www.syncfusion.com/spreadsheet-editor-sdk/maui-spreadsheet-editor).

## Ribbon commands

* **A selected cell is required.** The three commands are disabled when no cell is selected. The ScreenTip reads "Select a cell to set the freeze position."
* **The freeze position cannot be typed.** The ribbon freezes at the active cell only. You cannot enter a row or column number. To freeze an exact number of rows or columns, set the `FrozenRows` and `FrozenColumns` properties from code.
* **The selection must not change during the command.** If the active cell changes before the Spreadsheet handles the command, the command fails with the message "The selection changed. Try again." Select the cell again and repeat the command.
* **A cell in the first row or the first column freezes nothing on that axis.** Freeze Rows needs at least one row above the active cell. Freeze Columns needs at least one column to the left.
* **Unfreeze Panes removes both axes.** Use **Unfreeze Rows** or **Unfreeze Columns** to remove only one axis.
* **The commands are unavailable while the Spreadsheet is loading or busy.**
* **Each command acts on the active worksheet.** Freeze settings of other worksheets are not changed.

## Code

* `FrozenRows` and `FrozenColumns` throw an `ArgumentException` for a negative value.
* A count that is larger than the number of rows or columns of the active worksheet is rejected with the message "The freeze counts are outside the sheet bounds." The property returns to the last confirmed value, and the `OperationFailed` event is raised.
* When the Spreadsheet engine has freezing turned off, the property change fails with the code `FEATURE_DISABLED`. The `SfSpreadsheet` class does not expose a public property to turn freezing off.

## Not verified

The following behaviors could not be verified from the MAUI Spreadsheet repository.

* Whether frozen panes are written to a workbook when you save it, and restored when you open it.
* The maximum number of rows or columns that can be frozen on a small screen.
* How frozen panes interact with hidden rows, hidden columns, and merged cells.

## See also

* [Freeze panes](./freeze-panes)
* [Freeze rows](./freeze-rows)
* [Freeze columns](./freeze-columns)
