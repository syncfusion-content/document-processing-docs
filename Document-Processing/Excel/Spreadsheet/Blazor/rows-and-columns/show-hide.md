---
layout: post
title: Hide and Show Rows and Columns in Blazor Spreadsheet | Syncfusion
description: Learn how to hide and show rows and columns in the Syncfusion Blazor Spreadsheet component using the context menu and the HideRowAsync, UnhideRowAsync, HideColumnAsync, and UnhideColumnAsync methods.
platform: document-processing
control: Rows and Columns
documentation: ug
---

# Hide and Show Rows and Columns in Blazor Spreadsheet

Hiding rows and columns removes them from view without deleting their data. Use this feature to focus on the relevant part of a worksheet, or to keep helper rows and columns out of sight. Hidden rows and columns can be shown again at any time, and their data is kept as it was.

You can hide and show rows and columns in the following ways,

* Using the context menu on the row or column headers.
* Using the `HideRowAsync`, `UnhideRowAsync`, `HideColumnAsync`, and `UnhideColumnAsync` methods, for example, when a button in your application should hide or show a set of rows or columns.

Hide and show operations can be undone and redone in a single step. For more information, see [Undo and Redo](../undo-redo).

## Row

### Hide and show rows via UI

To hide rows using the context menu:

1.  Select one or more **row headers**.

2.  **Right-click** the selected row headers to open the context menu.

3.  Select **Hide Rows**. The selected rows are hidden from the worksheet.

To show hidden rows:

1.  Select the row headers that span the hidden rows, for example, the rows above and below the hidden rows.

2.  **Right-click** the selected row headers to open the context menu.

3.  Select **Unhide Rows**. This option is displayed only when the selection contains hidden rows.

### Hide rows programmatically

Using the [HideRowAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_HideRowAsync) method, you can hide rows once the component is loaded. The available parameters in the method are:

| Parameter | Type | Description |
| -- | -- | -- |
| startRowIndex | int | The zero-based index of the first row to hide. |
| endRowIndex | int | The zero-based index of the last row to hide. The range is inclusive. |

The method applies to the active sheet. If an index is invalid or out of range, the call does nothing and no error is raised.

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="HideRowsHandler" Content="Hide Rows"></SfButton>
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

    public async Task HideRowsHandler()
    {
        // Hide rows 5 to 10 (row indexes 4 to 9) in the active sheet
        await SpreadsheetInstance.HideRowAsync(4, 9);
    }
}

{% endhighlight %}
{% endtabs %}

### Show hidden rows programmatically

Using the [UnhideRowAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_UnhideRowAsync) method, you can show hidden rows once the component is loaded. The available parameters in the method are:

| Parameter | Type | Description |
| -- | -- | -- |
| startRowIndex | int | The zero-based index of the first row to show. |
| endRowIndex | int | The zero-based index of the last row to show. The range is inclusive. |

The method applies to the active sheet. If an index is invalid or out of range, the call does nothing and no error is raised.

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="UnhideRowsHandler" Content="Show Rows"></SfButton>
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

    public async Task UnhideRowsHandler()
    {
        // Show the hidden rows from row 5 to row 10 (row indexes 4 to 9) in the active sheet
        await SpreadsheetInstance.UnhideRowAsync(4, 9);
    }
}

{% endhighlight %}
{% endtabs %}

## Column

### Hide and show columns via UI

To hide columns using the context menu:

1.  Select one or more **column headers**.

2.  **Right-click** the selected column headers to open the context menu.

3.  Select **Hide Columns**. The selected columns are hidden from the worksheet.

To show hidden columns:

1.  Select the column headers that span the hidden columns, for example, the columns to the left and right of the hidden columns.

2.  **Right-click** the selected column headers to open the context menu.

3.  Select **Unhide Columns**. This option is displayed only when the selection contains hidden columns.

### Hide columns programmatically

Using the [HideColumnAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_HideColumnAsync) method, you can hide columns once the component is loaded. The available parameters in the method are:

| Parameter | Type | Description |
| -- | -- | -- |
| startColumnIndex | int | The zero-based index of the first column to hide. |
| endColumnIndex | int | The zero-based index of the last column to hide. The range is inclusive. |

The method applies to the active sheet. If an index is invalid or out of range, the call does nothing and no error is raised.

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="HideColumnsHandler" Content="Hide Columns"></SfButton>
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

    public async Task HideColumnsHandler()
    {
        // Hide columns B to D (column indexes 1 to 3) in the active sheet
        await SpreadsheetInstance.HideColumnAsync(1, 3);
    }
}

{% endhighlight %}
{% endtabs %}

### Show hidden columns programmatically

Using the [UnhideColumnAsync()](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.Spreadsheet.SfSpreadsheet.html#Syncfusion_Blazor_Spreadsheet_SfSpreadsheet_UnhideColumnAsync) method, you can show hidden columns once the component is loaded. The available parameters in the method are:

| Parameter | Type | Description |
| -- | -- | -- |
| startColumnIndex | int | The zero-based index of the first column to show. |
| endColumnIndex | int | The zero-based index of the last column to show. The range is inclusive. |

The method applies to the active sheet. If an index is invalid or out of range, the call does nothing and no error is raised.

**Example**

{% tabs %}
{% highlight razor tabtitle="Index.razor" %}

@page "/"
@using Syncfusion.Blazor.Spreadsheet
@using Syncfusion.Blazor.Buttons

<SfButton OnClick="UnhideColumnsHandler" Content="Show Columns"></SfButton>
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

    public async Task UnhideColumnsHandler()
    {
        // Show the hidden columns from column B to column D (column indexes 1 to 3) in the active sheet
        await SpreadsheetInstance.UnhideColumnAsync(1, 3);
    }
}

{% endhighlight %}
{% endtabs %}

N> When the sheet is protected, hiding or showing rows is available only when the **Format Rows** permission is enabled, and hiding or showing columns is available only when the **Format Columns** permission is enabled in the **Protect Sheet** dialog. For more information, see [Protection](../protection).
