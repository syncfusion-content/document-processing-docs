---
layout: post
title: Context Menu in .NET MAUI Spreadsheet | Syncfusion
description: Learn about the cell, row header, column header, and sheet tab context menus in the Syncfusion .NET MAUI Spreadsheet, and the commands that each menu offers.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Context menu in .NET MAUI Spreadsheet

The [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) shows a context menu when the user right-clicks a cell, a row header, a column header, or a sheet tab. Each target has its own set of commands. The menus come from the Spreadsheet engine that the control hosts.

## Open the context menu

1. Right-click the target: a cell, a row header, a column header, or a sheet tab.
2. The menu opens next to the pointer. Select a command.

   ![Context menu opened on a cell](./images/maui-spreadsheet-context-menu.png)

When a context menu opens, the Spreadsheet closes any open ribbon popup, so that two menus never overlap.

The repository does not describe how to open these menus with touch on Android and iOS, so that gesture could not be verified. See [Mobile cell menu](#mobile-cell-menu) for the menu that the Spreadsheet shows on those platforms.

## Cell context menu

Right-click a cell inside the worksheet.

| Menu item | Items inside | Description |
| --- | --- | --- |
| **Cut** | | Cuts the selected cells. |
| **Copy** | | Copies the selected cells. |
| **Paste** | | Pastes the clipboard content. |
| **Paste Special** | **Values**, **Formats** | Pastes only the values, or only the formats. |
| **Filter** | **Clear Filter**, **Reapply**, **Filter by Value of Selected Cell** | Filters the data range. See [Filter](./filter). |
| **Sort** | **Ascending**, **Descending**, **Custom Sort...** | Sorts the data range. See [Sort](./sort). |
| **Hyperlink** | | Adds a hyperlink. For a cell that has a link, the menu shows **Edit Hyperlink**, **Remove Hyperlink**, and **Open Hyperlink**. |

The cell menu also contains items for comments and, when notes are turned on, items for notes. The repository does not list the exact captions that the comment and note items show, so they are not documented here.

The clipboard items appear when the clipboard is turned on for the workbook. The **Filter** item appears when filtering is turned on, and the **Sort** item appears when sorting is turned on. The **Hyperlink** item appears when hyperlinks are turned on.

## Row header context menu

Right-click a row header.

| Menu item | Description |
| --- | --- |
| **Cut**, **Copy**, **Paste**, **Paste Special** | Clipboard commands for the selected rows. |
| **Insert Row** (**Insert Rows** for several rows) | Opens a submenu with **Above** and **Below**. |
| **Delete Row** (**Delete Rows** for several rows) | Deletes the selected rows. |
| **Hide Row** (**Hide Rows** for several rows) | Hides the selected rows. |
| **Unhide Rows** | Shows hidden rows in the selection. The item appears only when the selection has hidden rows. |

![Context menu opened on a row header](./images/maui-spreadsheet-row-header-context-menu.png)

## Column header context menu

Right-click a column header.

| Menu item | Description |
| --- | --- |
| **Cut**, **Copy**, **Paste**, **Paste Special** | Clipboard commands for the selected columns. |
| **Insert Column** (**Insert Columns** for several columns) | Opens a submenu with **Before** and **After**. |
| **Delete Column** (**Delete Columns** for several columns) | Deletes the selected columns. |
| **Hide Column** (**Hide Columns** for several columns) | Hides the selected columns. |
| **Unhide Columns** | Shows hidden columns in the selection. The item appears only when the selection has hidden columns. |

![Context menu opened on a column header](./images/maui-spreadsheet-column-header-context-menu.png)

## Select-all cell context menu

Right-click the cell at the intersection of the row headers and the column headers. The menu contains the clipboard commands, **Filter**, and **Sort**, with the same items as the cell menu.

## Sheet tab context menu

Right-click a sheet tab at the bottom of the Spreadsheet.

| Menu item | Description |
| --- | --- |
| **Insert** | Inserts a new worksheet. See [Add a worksheet](./worksheet#add-a-worksheet-in-net-maui-spreadsheet). |
| **Delete** | Deletes the worksheet after a confirmation. See [Delete a worksheet](./worksheet#delete-a-worksheet-in-net-maui-spreadsheet). |
| **Duplicate** | Creates a copy of the worksheet. |
| **Rename** | Makes the tab text editable. See [Rename a worksheet](./worksheet#rename-a-worksheet-in-net-maui-spreadsheet). |
| **Hide** | Hides the worksheet. See [Sheet visibility](./worksheet#sheet-visibility-in-net-maui-spreadsheet). |
| **Protect Sheet** | Protects the worksheet. For a protected worksheet, the item shows **Unprotect Sheet**. |
| **Move Right** | Moves the worksheet one position to the right. |
| **Move Left** | Moves the worksheet one position to the left. |

![Context menu opened on a sheet tab](./images/maui-spreadsheet-bottom-context-menu.png)

Some items are disabled in these cases.

* **Delete** and **Hide** are disabled when only one visible worksheet remains.
* **Insert** is disabled when the workbook does not allow inserting sheets, or when the workbook is protected.
* **Delete** is disabled when the workbook does not allow deleting sheets.
* **Duplicate**, **Rename**, **Hide**, **Delete**, **Insert**, **Move Left**, and **Move Right** are disabled when a password or protection is set on the workbook.

## Mobile cell menu

On Android and iOS, the Spreadsheet turns on a compact clipboard popup. The first tap selects a cell. A second tap on the active cell opens a popup with three buttons: **Cut**, **Copy**, and **Paste**. A drag of more than 8 pixels, a scroll, or a second finger does not open the popup. Tapping the active cell again closes it.

**Screenshot unavailable in the repository:** Compact clipboard popup on a mobile device
On these platforms, the long-press context menu of the browser is turned off for the Spreadsheet.

## Limitations

* The context menus cannot be changed from `SfSpreadsheet`. The class does not expose a public API to add, remove, or rename menu items, so menu customization could not be documented.
* The menu captions come from the Spreadsheet engine and are in English. A public localization API was not found in the repository.
* The comments and notes items, the **Custom Sort...** dialog, and the **Protect Sheet** dialog are part of the Spreadsheet engine. Their options are not documented in the repository.

## See also

* [Sort](./sort)
* [Filter](./filter)
* [Add a worksheet](./worksheet#add-a-worksheet-in-net-maui-spreadsheet)
* [Sheet visibility](./worksheet#sheet-visibility-in-net-maui-spreadsheet)
