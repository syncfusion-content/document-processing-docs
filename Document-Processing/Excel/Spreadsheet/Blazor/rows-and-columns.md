---
layout: post
title: Rows and Columns in Blazor Spreadsheet | Syncfusion
description: Learn how to manage rows and columns in the Syncfusion Blazor Spreadsheet, including resizing and customization.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Rows and Columns in Blazor Spreadsheet

The [Blazor Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/blazor-spreadsheet-editor) is a tabular format consisting of rows and columns. The intersection of a row and a column is called a cell. The operations that you can perform on rows and columns include,

* Insert
* Hide and Show
* Delete
* Setting Row and Column Count

## Insert

You can insert rows or columns anywhere in a spreadsheet.

### Row

You can insert rows in the following ways,

#### Insert Rows via UI

To insert a row using the context menu:

1.  Click the **row header** where the new row should appear.

2.  **Right-click** the row header to open the context menu.

3.  Select **Insert Rows Above** to insert the new row above the selected row, or **Insert Rows Below** to insert it below.

4.  The new row is added to the worksheet, and formatting from the adjacent row is preserved.

#### Insert rows programmatically

Using the [InsertRowAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_InsertRowAsync_System_Int32_System_Int32_System_Object_Syncfusion_Blazor_Spreadsheet_RowPosition_) method, you can insert rows once the component is loaded. The available parameters in the [InsertRowAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_InsertRowAsync_System_Int32_System_Int32_System_Object_Syncfusion_Blazor_Spreadsheet_RowPosition_) method are:

| Parameter | Type | Description |
| -- | -- | -- |
| startIndex | int | The zero-based row index where the insertion begins. |
| rowCount | int | The number of rows to insert. |
| sheet | string | int (Optional) | The target sheet. Pass a `string` to use the sheet name or an `int` to use the sheet index. If omitted, the active sheet is used. |
| position | Enum | The position relative to `startIndex`. Valid values are `Above` and `Below`. Default: `Above`. |

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="InsertRowsHandler" Content="Insert Rows"></SfButton>
<SfSpreadsheet @ref="SpreadsheetInstance" DataSource="DataSourceBytes">
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

@code {
    public byte[] DataSourceBytes { get; set; }
    public SfSpreadsheet SpreadsheetInstance;

    protected override void OnInitialized()
    {
        string filePath = "wwwroot/Sample.xlsx";
        DataSourceBytes = File.ReadAllBytes(filePath);
    }

    public async Task InsertRowsHandler()
    {
        // Insert 2 rows above row index 0 in the active sheet
        await SpreadsheetInstance.InsertRowAsync(0, 2);

        // Insert 3 rows below row index 2 in the sheet named "Sheet2"
        await SpreadsheetInstance.InsertRowAsync(2, 3, "Sheet2", RowPosition.Below);

        // Insert 1 row above row index 1 in the active sheet
        await SpreadsheetInstance.InsertRowAsync(1, 1, null, RowPosition.Above);

        // Insert 4 rows below row index 3 in the sheet at index 3
        await SpreadsheetInstance.InsertRowAsync(3, 4, 3, RowPosition.Below);
    }
}

{% endhighlight %}
{% endtabs %}

N> If the `sheet` parameter is `null` or omitted, the operation targets the active sheet. When the `sheet` parameter is an `int`, the value is treated as the zero-based sheet index (for example, `3` targets the fourth sheet in the workbook).

### Column

You can insert columns in the following ways,

#### Insert Columns Via UI

To insert a column using the context menu:

1.  Click the **column header** of the column where the new column should appear.

2.  **Right-click** the column header to open the context menu.

3.  Select **Insert Columns to the Left** to insert the new column to the left of the selected column, or **Insert Columns to the Right** to insert it to the right.

4.  The new column is added to the worksheet, and formatting from the adjacent column is preserved.

#### Insert Columns programmatically

* Using the [InsertColumnAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_InsertColumnAsync_System_Int32_System_Int32_System_Object_Syncfusion_Blazor_Spreadsheet_ColumnPosition_) method, you can insert columns once the component is loaded. The available parameters in the [InsertColumnAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_InsertColumnAsync_System_Int32_System_Int32_System_Object_Syncfusion_Blazor_Spreadsheet_ColumnPosition_) method are:

| Parameter | Type | Description |
| -- | -- | -- |
| startIndex | int | The zero-based column index where the insertion begins. |
| columnCount | int | The number of columns to insert. |
| sheet | string | int (Optional) | The target sheet. Pass a `string` to use the sheet name or an `int` to use the sheet index. If omitted, the active sheet is used. |
| position | Enum | The position relative to `startIndex`. Valid values are `Left` and `Right`. Default: `Right`. |

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="InsertColumnsHandler" Content="Insert Columns"></SfButton>
<SfSpreadsheet @ref="SpreadsheetInstance" DataSource="DataSourceBytes">
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

@code {
    public byte[] DataSourceBytes { get; set; }
    public SfSpreadsheet SpreadsheetInstance;

    protected override void OnInitialized()
    {
        string filePath = "wwwroot/Sample.xlsx";
        DataSourceBytes = File.ReadAllBytes(filePath);
    }

    public async Task InsertColumnsHandler()
    {
        // Insert 2 columns to the right of column index 2
        await SpreadsheetInstance.InsertColumnAsync(2, 2);

        // Insert 3 columns to the left of column index 5
        await SpreadsheetInstance.InsertColumnAsync(5, 3, null, ColumnPosition.Left);

        // Insert 1 column to the right of column B in Sheet2
        await SpreadsheetInstance.InsertColumnAsync(1, 1, "Sheet2", ColumnPosition.Right);

        // Insert 4 columns to the left of column D in the sheet at index 3
        await SpreadsheetInstance.InsertColumnAsync(3, 4, 3, ColumnPosition.Left);
    }
}

{% endhighlight %}
{% endtabs %}

N> When the sheet is protected, **Insert Rows Above**, **Insert Rows Below**, **Insert Columns to the Left**, and **Insert Columns to the Right** are available only when the **Insert Rows** or **Insert Columns** permission is enabled in the **Protect Sheet** dialog.

## Hide and Show

You can hide rows or columns that are not needed and show them again at any time. Hidden rows and columns remain in the worksheet, and their data is preserved.

### Row

You can hide and show rows in the following ways,

#### Hide and show rows via UI

To hide rows using the context menu:

1.  Select one or more **row headers**.

2.  **Right-click** the selected row headers to open the context menu.

3.  Select **Hide Rows**.

To show hidden rows:

1.  Select the row headers that span the hidden rows, for example, select the rows above and below the hidden rows.

2.  **Right-click** the selected row headers to open the context menu.

3.  Select **Unhide Rows**. This option is displayed only when the selection contains hidden rows.

You can also use the following keyboard shortcuts:

| Windows | MAC | Actions |
|-----|----- | -----|
| <kbd>Ctrl</kbd> + <kbd>9</kbd> | <kbd>⌘</kbd> + <kbd>9</kbd> | Hides the selected rows. |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>9</kbd> | <kbd>⌘</kbd> + <kbd>⇧</kbd> + <kbd>9</kbd> | Shows the hidden rows in the selection. |

N> The shortcuts are not applied while a cell is in edit mode.

#### Hide and show rows programmatically

Using the [HideRowAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_HideRowAsync) method, you can hide rows once the component is loaded, and using the UN[HideRowAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_HideRowAsync) method, you can show them again. The available parameters in these methods are:

| Parameter | Type | Description |
| -- | -- | -- |
| startRowIndex | int | The zero-based index of the first row to hide or show. |
| endRowIndex | int | The zero-based index of the last row to hide or show. The range is inclusive. |

The methods apply to the active sheet. If an index is invalid or out of range, the call does nothing and no error is raised.

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="HideShowRowsHandler" Content="Hide and Show Rows"></SfButton>
<SfSpreadsheet @ref="SpreadsheetInstance" DataSource="DataSourceBytes">
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

@code {
    public byte[] DataSourceBytes { get; set; }
    public SfSpreadsheet SpreadsheetInstance;

    protected override void OnInitialized()
    {
        string filePath = "wwwroot/Sample.xlsx";
        DataSourceBytes = File.ReadAllBytes(filePath);
    }

    public async Task HideShowRowsHandler()
    {
        // Hide rows 5 to 10 (row indexes 4 to 9) in the active sheet
        await SpreadsheetInstance.HideRowAsync(4, 9);
        
        // Show the hidden rows again
        await SpreadsheetInstance.UnhideRowAsync(4, 9);
    }
}

{% endhighlight %}
{% endtabs %}

N> Row indexes are zero-based. For example, `HideRowAsync(4, 9)` hides the rows displayed as 5 to 10.

### Column

You can hide and show columns in the following ways,

#### Hide and show columns via UI

To hide columns using the context menu:

1.  Select one or more **column headers**.

2.  **Right-click** the selected column headers to open the context menu.

3.  Select **Hide Columns**.

To show hidden columns:

1.  Select the column headers that span the hidden columns, for example, select the columns to the left and right of the hidden columns.

2.  **Right-click** the selected column headers to open the context menu.

3.  Select **Unhide Columns**. This option is displayed only when the selection contains hidden columns.

You can also use the following keyboard shortcuts:

| Windows | MAC | Actions |
|-----|----- | -----|
| <kbd>Ctrl</kbd> + <kbd>0</kbd> | <kbd>⌘</kbd> + <kbd>0</kbd> | Hides the selected columns. |
| <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>0</kbd> | <kbd>⌘</kbd> + <kbd>⇧</kbd> + <kbd>0</kbd> | Shows the hidden columns in the selection. |

N> The shortcuts are not applied while a cell is in edit mode.

#### Hide and show columns programmatically

Using the [HideColumnAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_HideColumnAsync) method, you can hide columns once the component is loaded, and using the UN[HideColumnAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_HideColumnAsync) method, you can show them again. The available parameters in these methods are:

| Parameter | Type | Description |
| -- | -- | -- |
| startColumnIndex | int | The zero-based index of the first column to hide or show. |
| endColumnIndex | int | The zero-based index of the last column to hide or show. The range is inclusive. |

The methods apply to the active sheet. If an index is invalid or out of range, the call does nothing and no error is raised.

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="HideShowColumnsHandler" Content="Hide and Show Columns"></SfButton>
<SfSpreadsheet @ref="SpreadsheetInstance" DataSource="DataSourceBytes">
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

@code {
    public byte[] DataSourceBytes { get; set; }
    public SfSpreadsheet SpreadsheetInstance;

    protected override void OnInitialized()
    {
        string filePath = "wwwroot/Sample.xlsx";
        DataSourceBytes = File.ReadAllBytes(filePath);
    }

    public async Task HideShowColumnsHandler()
    {
        // Hide columns B to D (column indexes 1 to 3) in the active sheet
        await SpreadsheetInstance.HideColumnAsync(1, 3);
        
        // Show the hidden columns again
        await SpreadsheetInstance.UnhideColumnAsync(1, 3);
    }
}

{% endhighlight %}
{% endtabs %}

N> When the sheet is protected, hiding or showing rows is available only when the **Format Rows** permission is enabled, and hiding or showing columns is available only when the **Format Columns** permission is enabled in the **Protect Sheet** dialog. For more information, see [Protection](./protection).

N> Hide and show operations can be reverted and reapplied as a single step using undo and redo. For more information, see [Undo and Redo](./undo-redo).

## Delete

You can delete rows or columns from a spreadsheet. The rows below the deleted rows move up, and the columns to the right of the deleted columns move left. Formulas, cell references, named ranges, and formatting are updated automatically.

### Row

You can delete rows in the following ways,

#### Delete rows via UI

To delete rows using the context menu:

1.  Select one or more **row headers**. Non-adjacent row headers can also be selected by holding the <kbd>Ctrl</kbd> key.

2.  **Right-click** the selected row headers to open the context menu.

3.  Select **Delete Row** (or **Delete Rows** when more than one row is selected).

4.  The selected rows are removed from the worksheet, and the rows below them move up.

#### Delete rows programmatically

Using the [DeleteRowAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_DeleteRowAsync) method, you can delete rows once the component is loaded. The available parameters in the method are:

| Parameter | Type | Description |
| -- | -- | -- |
| rowIndex | int | The zero-based index of the first row to delete. |
| count | int | The number of rows to delete. The value must be greater than 0. |
| sheetIndex | int (Optional) | The zero-based index of the worksheet from which the rows are deleted. Default: `0`. |

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="DeleteRowsHandler" Content="Delete Rows"></SfButton>
<SfSpreadsheet @ref="SpreadsheetInstance" DataSource="DataSourceBytes">
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

@code {
    public byte[] DataSourceBytes { get; set; }
    public SfSpreadsheet SpreadsheetInstance;

    protected override void OnInitialized()
    {
        string filePath = "wwwroot/Sample.xlsx";
        DataSourceBytes = File.ReadAllBytes(filePath);
    }

    public async Task DeleteRowsHandler()
    {
        // Delete 2 rows starting from row index 0 in the first sheet
        await SpreadsheetInstance.DeleteRowAsync(0, 2);
        
        // Delete 3 rows starting from row index 2 in the sheet at index 2
        await SpreadsheetInstance.DeleteRowAsync(2, 3, 2);
    }
}

{% endhighlight %}
{% endtabs %}

N> The `sheetIndex` parameter is the zero-based index of the worksheet in the workbook. If it is omitted, the first worksheet (index `0`) is used. Pass another value, for example `2`, to delete rows from the worksheet at that index, regardless of the active sheet.

### Column

You can delete columns in the following ways,

#### Delete columns via UI

To delete columns using the context menu:

1.  Select one or more **column headers**. Non-adjacent column headers can also be selected by holding the <kbd>Ctrl</kbd> key.

2.  **Right-click** the selected column headers to open the context menu.

3.  Select **Delete Column** (or **Delete Columns** when more than one column is selected).

4.  The selected columns are removed from the worksheet, and the columns to the right move left.

#### Delete columns programmatically

Using the [DeleteColumnAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_DeleteColumnAsync) method, you can delete columns once the component is loaded. The available parameters in the method are:

| Parameter | Type | Description |
| -- | -- | -- |
| columnIndex | int | The zero-based index of the first column to delete. |
| count | int | The number of columns to delete. The value must be greater than 0. |
| sheetIndex | int (Optional) | The zero-based index of the worksheet from which the columns are deleted. Default: `0`. |

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="DeleteColumnsHandler" Content="Delete Columns"></SfButton>
<SfSpreadsheet @ref="SpreadsheetInstance" DataSource="DataSourceBytes">
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

@code {
    public byte[] DataSourceBytes { get; set; }
    public SfSpreadsheet SpreadsheetInstance;

    protected override void OnInitialized()
    {
        string filePath = "wwwroot/Sample.xlsx";
        DataSourceBytes = File.ReadAllBytes(filePath);
    }

    public async Task DeleteColumnsHandler()
    {
        // Delete 2 columns starting from column index 0 in the first sheet
        await SpreadsheetInstance.DeleteColumnAsync(0, 2);
        
        // Delete 3 columns starting from column index 2 in the sheet at index 2
        await SpreadsheetInstance.DeleteColumnAsync(2, 3, 2);
    }
}

{% endhighlight %}
{% endtabs %}

N> The delete menu items are disabled and the delete methods do nothing when the `AllowDelete` property is set to `false`.

N> When the sheet is protected, deleting rows is available only when the **Delete Rows** permission is enabled, and deleting columns is available only when the **Delete Columns** permission is enabled in the **Protect Sheet** dialog. For more information, see [Protection](./protection).

N> Delete operations can be reverted and reapplied using undo and redo. For more information, see [Undo and Redo](./undo-redo).

## Setting Row and Column Count

The Blazor Spreadsheet component enables you to define the initial number of rows and columns using the [`RowCount`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_RowCount) and [`ColumnCount`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_ColumnCount) properties.

* The default `RowCount` is **1000**.
* The default `ColumnCount` is **200**.

### Rendering Behavior

- **Without Data Source:** 

  - When no data is bound to the spreadsheet, the sheet renders empty cells up to the specified row and column counts.

- **With Data Source (e.g., byte array or imported file):**

  - If the data source contains fewer rows and columns than the specified row and column counts, the spreadsheet renders additional empty rows and columns to meet those counts.
  - If the data source contains more rows and columns than the specified row and column counts, the spreadsheet renders enough rows and columns to display all the data (i.e., it extends beyond those counts to fit the data). Your data is never truncated by these properties.

You can set these properties as follows:

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet

<SfSpreadsheet RowCount="1200" ColumnCount="300" >
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

{% endhighlight %}
{% endtabs %}

## AutoFit Rows and Columns in Blazor Spreadsheet

AutoFit in the [Blazor Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/blazor-spreadsheet-editor) component automatically adjusts the width of columns or the height of rows to fit their content. This helps improve readability by ensuring that cell values are fully visible without manual resizing.

To control this functionality, use the [AllowAutofit](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_AllowAutofit) property. When enabled, users can autofit rows and columns by double-clicking the boundaries of row and column headers. You can also apply autofit programmatically using the [AutoFitAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_AutoFitAsync_System_String_) method.

### Enabling autofit

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet

<SfSpreadsheet AllowAutofit="true">
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

{% endhighlight %}
{% endtabs %}

N> When `AllowAutofit` is set to **true**, users can autofit rows and columns by double-clicking the header boundaries. If it is set to **false**, the double-click autofit behavior is disabled.

### Autofit options

| Operation | Description |
|------------|-------------|
| Autofit columns | Adjusts the width of the selected columns to fit their content. |
| Autofit rows | Adjusts the height of the selected rows to fit their content. |

N> Autofit is applied based on the selected range or the range passed to the API method.

### Autofit via UI

To autofit rows or columns through the user interface, follow these steps:

1. Select the worksheet area you want to adjust.
2. Double-click the boundary of a column header to autofit the column width.
3. Double-click the boundary of a row header to autofit the row height.

This automatically resizes the selected columns or rows based on their cell content.

N> Autofit via UI is available only when `AllowAutofit` is enabled.

### Autofit programmatically

The `AutoFitAsync()` method adjusts the width of columns or height of rows in the active sheet to fit their content automatically.

#### Range behavior

| Range format | Autofit behavior |
|-------------|------------------|
| `A:D` or `B:B` | Autofit columns |
| `1:1` or `1:10` | Autofit rows |

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet

<button class="e-btn" @onclick="AutoFitColumns">AutoFit columns</button>
<button class="e-btn" @onclick="AutoFitRows">AutoFit rows</button>

<SfSpreadsheet @ref="SpreadsheetRef"
               DataSource="DataSourceBytes"
               AllowAutofit="true">
    <SpreadsheetRibbon></SpreadsheetRibbon>
</SfSpreadsheet>

@code {
    private SfSpreadsheet SpreadsheetRef;
    private byte[] DataSourceBytes;

    protected override void OnInitialized()
    {
        string filePath = "wwwroot/Sample.xlsx";
        DataSourceBytes = File.ReadAllBytes(filePath);
    }

    private async Task AutoFitColumns()
    {
        await SpreadsheetRef.AutoFitAsync("A:D");
    }

    private async Task AutoFitRows()
    {
        await SpreadsheetRef.AutoFitAsync("1:10");
    }
}

{% endhighlight %}
{% endtabs %}