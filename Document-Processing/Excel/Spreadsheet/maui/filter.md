---
layout: post
title: Filtering in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to apply and clear filters from the Sort & Filter menu of the Syncfusion .NET MAUI Spreadsheet ribbon and from the cell context menu.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Filtering in .NET MAUI Spreadsheet

Filtering shows only the rows of a data range that meet a condition, and hides the other rows. Users apply and clear filters from the **Sort & Filter** menu in the **Home** tab, or from the cell context menu.

## Apply a filter using the ribbon

1. Select a cell inside the data range that you want to filter.
2. Select the **Home** tab in the ribbon.
3. In the **Editing** group, select **Sort & Filter**.

   ![Sort & Filter menu in the Editing group of the Home tab](./images/maui-spreadsheet-sort-filter.png)

4. Select **Filter**. A filter button appears in each column header cell of the data range.

   ![Filter buttons in the first row of the data range](./images/maui-spreadsheet-filter-column.png)

5. Select a filter button, and choose the values or the condition to keep. The worksheet hides the rows that do not match.

   Verify the result as shown in the following image.

   ![Worksheet with filtered rows](./images/maui-spreadsheet-filter-apply.png)

The filter dialog that opens from a filter button is part of the Spreadsheet engine that the control hosts. The repository does not describe its options, so they are not documented here.

## Clear a filter using the ribbon

1. Select the **Home** tab.
2. Select **Sort & Filter**, and then select **Clear**.
3. The Spreadsheet removes the filter conditions, shows all rows again, and removes the filter buttons.

   ![Worksheet after the filter is cleared](./images/maui-spreadsheet-filter-clear.png)

The **Sort & Filter** menu is enabled when a filter is active, so you can reach **Clear** even when the selection has no resolvable data range.

## Filter using the context menu

1. Right-click a cell inside the data range.
2. Select **Filter**, and then choose one of the following items.

   | Menu item | Result |
   | --- | --- |
   | **Clear Filter** | Clears the filter. |
   | **Reapply** | Applies the current filter conditions again, for example after the data changed. |
   | **Filter by Value of Selected Cell** | Keeps only the rows whose value in the column matches the value of the selected cell. |

   ![Filter submenu in the cell context menu](./images/maui-spreadsheet-filter-context-menu.png)

For the full list of context menu items, see [Context menu](./contextmenu).

## Expected behavior

* **Filter** and **Clear** share the **Sort & Filter** menu. The menu is available when sorting, filtering, or clearing is possible.
* **Filter** is disabled until the Spreadsheet can resolve a data range for the selection.
* The menu is disabled until the Spreadsheet has finished loading, while it is busy, and when filtering is turned off for the worksheet.
* **Clear** removes both the filter conditions and the filter buttons.

## Limitations

* The ribbon menu has no **Reapply** item. Use **Reapply** in the context menu.
* A public API for filtering is not available in `SfSpreadsheet`. The repository does not expose a filter method, so filtering by code could not be documented.
* How filters are saved to a workbook and restored from a file could not be verified from the repository.

## See also

* [Sort](./sort)
* [Context menu](./contextmenu)
* [Undo and redo](./undo-and-redo)
