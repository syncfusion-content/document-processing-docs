---
layout: post
title: Delete Rows and Columns in Blazor Spreadsheet | Syncfusion
description: Learn how to delete rows and columns in the Syncfusion Blazor Spreadsheet component using the context menu and the DeleteRowAsync and DeleteColumnAsync methods.
platform: document-processing
control: Rows and Columns
documentation: ug
---

# Delete Rows and Columns in Blazor Spreadsheet

You can delete rows or columns that are no longer needed from a spreadsheet. The rows below the deleted rows move up, and the columns to the right of the deleted columns move left. Formulas, cell references, named ranges, and formatting are updated automatically.

Delete operations can be undone and redone. For more information, see [Undo and Redo](../undo-redo).

## Row

You can delete rows in the following ways,

### Delete rows via UI

To delete rows using the context menu:

1.  Select one or more **row headers**. Non-adjacent row headers can also be selected by holding the <kbd>Ctrl</kbd> key.

2.  **Right-click** the selected row headers to open the context menu.

3.  Select **Delete Row** (or **Delete Rows** when more than one row is selected).

4.  The selected rows are removed from the worksheet, and the rows below them move up.

### Delete rows programmatically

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

## Column

You can delete columns in the following ways,

### Delete columns via UI

To delete columns using the context menu:

1.  Select one or more **column headers**. Non-adjacent column headers can also be selected by holding the <kbd>Ctrl</kbd> key.

2.  **Right-click** the selected column headers to open the context menu.

3.  Select **Delete Column** (or **Delete Columns** when more than one column is selected).

4.  The selected columns are removed from the worksheet, and the columns to the right move left.

### Delete columns programmatically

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

N> When the sheet is protected, deleting rows is available only when the **Delete Rows** permission is enabled, and deleting columns is available only when the **Delete Columns** permission is enabled in the **Protect Sheet** dialog. For more information, see [Protection](../protection).
