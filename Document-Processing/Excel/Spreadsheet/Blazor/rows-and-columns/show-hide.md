---
layout: post
title: Hide and Show Rows and Columns in Blazor Spreadsheet | Syncfusion
description: Learn how to hide and show rows and columns in the Syncfusion Blazor Spreadsheet component using the context menu and the HideRowAsync, UnhideRowAsync, HideColumnAsync, and UnhideColumnAsync methods.
platform: document-processing
control: Rows and Columns
documentation: ug
---

# Hide and Show Rows and Columns in Blazor Spreadsheet

You can show or hide the rows and columns in the spreadsheet through property binding, method, and context menu.

## Row

### Hide and show rows via UI

To hide rows using the context menu:

1.  Select one or more **row headers**.

2.  **Right-click** the selected row headers to open the context menu.

3.  Select **Hide Rows**. The selected rows are hidden from the worksheet.

To show hidden rows:

1.  Select the row headers that contain the hidden rows, for example, the rows above and below the hidden rows.

2.  **Right-click** the selected row headers to open the context menu.

3.  Select **Unhide Rows**. This option is displayed only when the selection contains hidden rows.

### Hide and show rows programmatically

Using the `HideRowAsync()` method, you can hide rows once the component is loaded, and using the `UnhideRowAsync()` method, you can show them again. The available parameters in these methods are:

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

## Column

### Hide and show columns via UI

To hide columns using the context menu:

1.  Select one or more **column headers**.

2.  **Right-click** the selected column headers to open the context menu.

3.  Select **Hide Columns**. The selected columns are hidden from the worksheet.

To show hidden columns:

1.  Select the column headers that contain the hidden columns, for example, the columns to the left and right of the hidden columns.

2.  **Right-click** the selected column headers to open the context menu.

3.  Select **Unhide Columns**. This option is displayed only when the selection contains hidden columns.

### Hide and show columns programmatically

Using the `HideColumnAsync()` method, you can hide columns once the component is loaded, and using the `UnhideColumnAsync()` method, you can show them again. The available parameters in these methods are:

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

N> When the sheet is protected, hiding or showing rows is available only when the **Format Rows** permission is enabled, and hiding or showing columns is available only when the **Format Columns** permission is enabled in the **Protect Sheet** dialog. For more information, see [Protection](../protection).

![Hide Show](images/hide-show-rows-and-columns.gif)