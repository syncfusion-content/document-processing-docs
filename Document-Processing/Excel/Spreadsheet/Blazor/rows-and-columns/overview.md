---
layout: post
title: Rows and Columns in Blazor Spreadsheet | Syncfusion
description: Learn about rows and columns in the Syncfusion Blazor Spreadsheet component, including insertion, deletion, visibility, and resizing.
platform: document-processing
control: Rows and Columns
documentation: ug
---

# Rows and Columns in Blazor Spreadsheet

The [Blazor Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/blazor-spreadsheet-editor) is a tabular format consisting of rows and columns. The intersection of a row and a column is called a cell. The operations that you can perform on rows and columns include,

* [Insert](./insert-rows-and-columns): Add new rows or columns anywhere in the worksheet.
* [Delete](./delete-rows-and-columns): Remove existing rows or columns from the worksheet.
* [Hide and Show](./show-hide): Hide rows or columns to remove them from view, and show them again.
* Setting Row and Column Count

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