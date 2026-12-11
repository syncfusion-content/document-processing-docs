---
layout: post
title: Sorting in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to sort worksheet data from the Sort & Filter menu of the Syncfusion .NET MAUI Spreadsheet ribbon and from the cell context menu.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Sorting in .NET MAUI Spreadsheet

Sorting arranges the rows of a data range in ascending or descending order of one column. Users sort from the **Sort & Filter** menu in the **Home** tab, or from the cell context menu.

## Sort using the ribbon

1. Select a cell in the column that you want to sort by. Select a cell inside the data range, not an empty cell next to it.
2. Select the **Home** tab in the ribbon.
3. In the **Editing** group, select **Sort & Filter**. The ScreenTip reads "Sort the selection, apply a filter, or clear the current filter."

   ![Sort & Filter menu in the Editing group of the Home tab](./images/maui-spreadsheet-sort.png)

4. Select a sort command.

   | Menu item | Result |
   | --- | --- |
   | **Sort A to Z** | Sorts the data in ascending order. |
   | **Sort Z to A** | Sorts the data in descending order. |

5. The rows of the data range are reordered by the selected column.

   Verify the result as shown in the following image.

   **Screenshot unavailable in the repository:** Worksheet data sorted in ascending order
## Sort using the context menu

1. Right-click a cell inside the data range.
2. Select **Sort**, and then choose one of the following items.

   | Menu item | Result |
   | --- | --- |
   | **Ascending** | Sorts the data in ascending order. |
   | **Descending** | Sorts the data in descending order. |
   | **Custom Sort...** | Opens the Custom Sort dialog. |

   ![Sort submenu in the cell context menu](./images/maui-spreadsheet-sort-context-menu.png)

The Custom Sort dialog is part of the Spreadsheet engine that the control hosts. The repository does not describe its options, so they are not documented here.

For the full list of context menu items, see [Context menu](./contextmenu).

## Expected behavior

* The sort treats the first row of the data range as data. A header row is sorted with the other rows.
* The sort range is resolved from the active cell. The **Sort & Filter** menu stays available only when the Spreadsheet can resolve a data range for the selection.
* The menu is disabled until the Spreadsheet has finished loading, while it is busy, and when sorting is turned off for the worksheet.
* The ribbon always shows **Sort A to Z** and **Sort Z to A**, including for number columns.

## Limitations

* The ribbon sorts by one column. Use **Custom Sort...** in the context menu for other sort options.
* The ribbon command does not exclude a header row from the sort.
* A public API for sorting is not available in `SfSpreadsheet`. The repository does not expose a sort method, so sorting by code could not be documented.
* How a sort treats merged cells, formulas, or hidden rows could not be verified from the repository.

## See also

* [Filter](./filter)
* [Context menu](./contextmenu)
* [Undo and redo](./undo-and-redo)
