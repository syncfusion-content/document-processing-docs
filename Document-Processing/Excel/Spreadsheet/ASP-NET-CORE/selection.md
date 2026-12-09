---
layout: post
title: Selection in ASP.NET Core Spreadsheet | Syncfusion
description: Learn about selection in the Syncfusion ASP.NET Core Spreadsheet control, including cell, row, column, and range selection options.
platform: document-processing
control: Selection
documentation: ug
---


# Selection in ASP.NET Core Spreadsheet

Selection highlights the cell, row, or column you select. You can perform selection using mouse, touch, or keyboard interactions. To enable selection, set the `mode` property in [`selectionSettings`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Spreadsheet.Spreadsheet.html#Syncfusion_EJ2_Spreadsheet_Spreadsheet_SelectionSettings) to `Single` or `Multiple`. Set it to `None` to disable UI selection.

The following table lists the available selection modes:

| Mode | Description |
|------|-------------|
| `Single` | Allows only one cell to be selected at a time. |
| `Multiple` | Allows multiple cells, rows, columns, or ranges to be selected. |
| `None` | Disables selection through the user interface. |

N> The default value of the `mode` property in `selectionSettings` is `Multiple`.

The Spreadsheet supports the following types of selection:

* Cell selection
* Row selection
* Column selection
* Select all

## Cell selection

Cell selection allows you to select one or more cells. Use the `selectRange()` method to select a cell or range programmatically.

You can select cells through the user interface in the following ways:

* Click a cell or use the arrow keys to navigate to it.
* To select a range, click a cell and drag across the required cells. Alternatively, hold `Shift` and use the arrow keys.
* To select non-adjacent cells or ranges, hold `Ctrl` and click the required cells.
* To select the current data region, based on the used range of the worksheet or the entire worksheet, use `Ctrl + A`.

You can also enter a cell reference or range name in the **Name box**, located to the left of the formula bar. Alternatively, press `Ctrl + G` to open the **Go To** dialog and navigate to a named or unnamed cell range.

## Row selection

Row selection allows you to select one or more rows.

You can select rows through the user interface in the following ways:

* Click a row header to select the row.
* To select multiple adjacent rows, click a row header and drag across the required row headers. Alternatively, hold `Shift` and use the arrow keys.
* To select non-adjacent rows, hold `Ctrl` and click the required row headers.
* Use the `selectRange()` method to select rows programmatically.

The following example demonstrates how to select the fifth row using the `selectRange` method.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/spreadsheet/asp-net-core/row-selection/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="SelectionController.cs" %}
{% include code-snippet/spreadsheet/asp-net-core/row-selection/selectionController.cs %}
{% endhighlight %}
{% endtabs %}



## Column selection

Column selection allows you to select one or more columns.

You can select columns through the user interface in the following ways:

* Click a column header to select the column.
* To select multiple adjacent columns, click a column header and drag across the required column headers. Alternatively, hold `Shift` and use the arrow keys.
* To select non-adjacent columns, hold `Ctrl` and click the required column headers.
* Use the `selectRange()` method to select columns programmatically.

The following example demonstrates how to select the third column using the `selectRange` method.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/spreadsheet/asp-net-core/column-selection/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="SelectionController.cs" %}
{% include code-snippet/spreadsheet/asp-net-core/column-selection/selectionController.cs %}
{% endhighlight %}
{% endtabs %}

## Select all

You can select the current data region, based on the used range of the worksheet or the entire worksheet in either of the following ways:

* Press `Ctrl + A`.
* Click the **Select All** button at the top-left corner of the worksheet, between the row and column headers.
* You can also select the entire worksheet programmatically by calling the `selectRange()` method with the full sheet range.

The following example demonstrates how to select the entire worksheet using the `selectRange` method.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/spreadsheet/asp-net-core/select-all/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="SelectionController.cs" %}
{% include code-snippet/spreadsheet/asp-net-core/select-all/selectionController.cs %}
{% endhighlight %}
{% endtabs %}

N>  Ctrl + A does not perform a worksheet selection when a cell is in edit mode, when focus is outside the worksheet grid, or when selectionSettings.mode is set to None.

## Get selected cell values

You can select single or multiple cells, rows, or columns using mouse and keyboard interactions. You can also programmatically perform selections using the [selectRange](https://ej2.syncfusion.com/documentation/api/spreadsheet/index-default#selectrange) method. This selection behavior is controlled by the [selectionSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Spreadsheet.Spreadsheet.html#Syncfusion_EJ2_Spreadsheet_Spreadsheet_SelectionSettings) property. Finally, you can retrieve the selected cell values as a collection using the [getData](https://ej2.syncfusion.com/documentation/api/spreadsheet/index-default#getdata) method.

The following example demonstrates how to retrieve the values from the selected cells as a collection programmatically:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/spreadsheet/asp-net-core/selected-cell-values/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="SelectedCellValuesController.cs" %}
{% include code-snippet/spreadsheet/asp-net-core/selected-cell-values/selectedCellValuesController.cs %}
{% endhighlight %}
{% endtabs %}

## Disable Selection

Set the `mode` property in [`selectionSettings`](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.Spreadsheet.Spreadsheet.html#Syncfusion_EJ2_Spreadsheet_Spreadsheet_SelectionSettings) to `None` to disable selection through the user interface.

The following example demonstrates how to disable UI selection in the Spreadsheet.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/spreadsheet/asp-net-core/disable-selection/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="SelectionController.cs" %}
{% include code-snippet/spreadsheet/asp-net-core/disable-selection/selectionController.cs %}
{% endhighlight %}
{% endtabs %}


