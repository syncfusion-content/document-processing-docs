---
layout: post
title: Selection in Vue Spreadsheet | Syncfusion
description: Learn about how to select cells, rows, columns, and ranges in the Syncfusion Vue Spreadsheet component.
control: Selection 
platform: document-processing
documentation: ug
---

# Selection in Vue Spreadsheet

Selection provides interactive support to highlight the cell, row, or column that you select. Selection can be done through Mouse, Touch, or Keyboard interaction. To enable selection, set `mode` as `Single` | `Multiple` in [`selectionSettings`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#selectionsettings). If you set `mode` to `None`, it disables the UI selection.

> The default value for `mode` in `selectionSettings` is `Multiple`.

You have the following options in Selection,

* Cell selection
* Row selection
* Column selection
* Select all

## Cell selection

Cell selection is used to select a single cell or a range of cells. It can be performed using the [`selectRange`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#selectrange) method.

**User Interface**:

* Click on a cell to select it, or use the arrow keys to navigate to and select it.
* To select a range, select a cell, then drag with the left mouse button over the range, or hold `Shift` and use the arrow keys.
* To select non-adjacent cells and cell ranges, hold `Ctrl` and select each cell or range.
* To select the current data region, based on the used range of the worksheet or the entire worksheet, use `Ctrl + A`.

You can quickly locate and select specific cells or ranges by entering their names or cell references in the Name box, located to the left of the formula bar. You can also select named or unnamed cells or ranges using the Go To (`Ctrl+G`) command.

## Row selection

Row selection is used to select a single or multiple rows.

**User Interface**:

You can perform row selection in any of the following ways:

* Click the row header.
* To select multiple rows, select a row header with the left mouse button and drag over to other row headers (or) use the `Shift + arrow` keys to select multiple rows.
* To select non-adjacent rows, hold `Ctrl` and select each row header.
* You can also use the `selectRange` method for row selection.

The following sample shows row selection in the spreadsheet, selecting the 5th row using the `selectRange` method.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selection-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selection-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/selection-cs1" %}

## Column selection

Column selection is used to select a single or multiple columns.

**User Interface**:

You can perform column selection in any of the following ways:

* Click the column header.
* To select multiple columns, select a column header with the left mouse button and drag over to other column headers (or) use the `Shift + arrow` keys to select the multiple columns.
* To select non-adjacent columns, hold `Ctrl` and select each column header.
* You can also use the `selectRange` method for row selection.

The following sample shows column selection in the spreadsheet, selecting the 3rd column using the `selectRange` method.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selection-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selection-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/selection-cs2" %}

## Select all

You can select the current data region, based on the used range of the worksheet or the entire worksheet in either of the following ways:

* Press `Ctrl + A`.
* Click the **Select All** button at the top-left corner of the worksheet, between the row and column headers.
* You can also select the entire worksheet programmatically by calling the `selectRange` method with the full sheet range.

The following sample selects the entire worksheet when it loads, using the `selectRange` method with the full sheet range.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selection-cs4/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selection-cs4/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/vue/selection-cs4" %}

N>  Ctrl + A does not perform a worksheet selection when a cell is in edit mode, when focus is outside the worksheet grid, or when selectionSettings.mode is set to None.

## Get selected cell values

You can select single or multiple cells, rows, or columns using mouse and keyboard interactions. You can also perform selections programmatically using the [selectRange](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#selectrange) method. This selection behavior is controlled by the [selectionSettings](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#selectionsettings) property. Finally, you can retrieve the selected cell values as a collection using the [getData](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#getdata) method.

Below is a code example demonstrating how to retrieve the selected cell values as a collection programmatically:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selected-cell-values/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selected-cell-values/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/selected-cell-values" %}

## Remove Selection

The following sample shows how to disable the selection in the spreadsheet. Setting `mode` to `None` in [`selectionSettings`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#selectionsettings) disables the UI selection.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selection-cs3/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/selection-cs3/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/selection-cs3" %}

## Note

You can refer to our [Vue Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/vue-spreadsheet-editor) feature tour page for its groundbreaking feature representations.