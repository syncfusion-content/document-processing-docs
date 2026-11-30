---
layout: post
title: Rows and Columns in Vue Spreadsheet | Syncfusion
description: Manage rows and columns in the Syncfusion Vue Spreadsheet, including insertion, deletion, resizing, and customization.
control: Rows and columns 
platform: document-processing
documentation: ug
---

# Rows and Columns in Vue Spreadsheet

Spreadsheet is a tabular format consisting of rows and columns. The intersection of a row and a column is called a cell. The list of operations that you can perform in rows and columns are,

* Insert
* Delete
* Show and Hide

## Insert

You can insert rows or columns anywhere in the spreadsheet. Use the [`allowInsert`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#allowinsert) property to enable or disable the insert option in the Spreadsheet. The default value is `true`.

### Row

The rows can be inserted in the following ways,

* Using [`insertRow`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#insertrow) method, you can insert the rows once the component is loaded.
* Using context menu, insert the empty rows in the desired position.

The following code example shows the options for inserting rows in the spreadsheet.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/insert-row-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/insert-row-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/insert-row-cs1" %}

### Column

The columns can be inserted in the following ways,

* Using [`insertColumn`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#insertcolumn) method, you can insert the columns once the component is loaded.
* Using context menu, insert the empty columns in the desired position.

The following code example shows the options for inserting columns in the spreadsheet.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/insert-column-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/insert-column-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/insert-column-cs1" %}

## Delete

Delete support provides an option for deleting the rows and columns in the spreadsheet. Use [`allowDelete`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#allowdelete) property to enable or disable the delete option in Spreadsheet.

The rows and columns can be deleted dynamically in the following ways,

* Using [`delete`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#delete) method, you can delete the loaded rows and columns.
* Using context menu, you can delete the selected rows and columns.

The following code example shows the delete operation of rows and columns in the spreadsheet.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/delete-row-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/delete-row-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/delete-row-cs1" %}

## Limitations of insert and delete

The following features have some limitations in Insert/Delete:

* Insert row/column between the formatting applied cells.
* Insert row/column between the data validation.
* Insert row/column between the conditional formatting applied cells.
* Insert/delete row/column between the filter applied cells.

## Hide and show

You can show or hide the rows and columns in the spreadsheet through property binding, method, and context menu.

### Row

The rows can be hidden or shown in the following ways:

* Using `hidden` property in row, you can hide/show the rows at initial load.
* Using `hideRow` method, you can hide the rows by specifying the start and end row index, set the last argument `hide` as `false` to unhide the hidden rows.
* Right-click on the row header and select the desired option from context menu
* To hide or show multiple non-adjacent rows, hold Ctrl while selecting the required row headers, then right-click any selected header and choose Hide or Show from the context menu.

### Column

The columns can be hidden or shown in the following ways:

* Using `hidden` property in columns, you can hide/show the columns at initial load.
* Using `hideColumn` method, you can hide the columns by specifying the start and end column index, set the last argument `hide` as `false` to unhide the hidden columns.
* Right-click on the column header and select the desired option from context menu
* To hide or show multiple non-adjacent columns, hold Ctrl while selecting the required column headers, then right-click any selected header and choose Hide or Show from the context menu.

The following code example shows the hide/show rows and columns operation in the spreadsheet.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/show-hide-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/show-hide-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/show-hide-cs1" %}

## Size

You can change the size of rows and columns in the spreadsheet by using [`setRowsHeight`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#setrowsheight) and [`setColumnsWidth`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#setcolumnswidth) methods.

### Row

You can change the height of single or multiple rows by using the [`setRowsHeight`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#setrowsheight) method.

You can provide the following types of ranges to the method:

* Single row range: `['2:2']`
* Multiple rows range: `['1:100']`
* Multiple rows with discontinuous range: `['1:10', '15:25', '30:40']`
* Multiple rows with different sheets: `['Sheet1!1:50', 'Sheet2!1:50', 'Sheet3!1:50']`

The following code example shows how to change the height for single/multiple rows in the spreadsheet.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/row-height-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/row-height-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/row-height-cs1" %}

### Column

You can change the width of single or multiple columns by using the [`setColumnsWidth`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#setcolumnswidth) method.

You can provide the following type of ranges to the method:

* Single column range: `['F:F']`
* Multiple columns range: `['A:F']`
* Multiple columns with discontinuous range: `['A:C', 'G:I', 'K:M']`
* Multiple columns with different sheets: `['Sheet1!A:H', 'Sheet2!A:H', 'Sheet3!A:H']`

The following code example shows how to change the width for single/multiple columns in the spreadsheet.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/column-width-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/column-width-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/column-width-cs1" %}

## AutoFit rows and columns

To automatically fit row heights and column widths to their content, double-click the relevant row or column header boundary. You can also use the [`autoFit`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#autofit) method to fit rows or columns programmatically.

### Row

The rows can be auto-fitted in the following ways:

* Double-click the lower boundary of a row header to fit that row's height to its content.
* Use the `autoFit` method to fit a single row or a range of rows programmatically.
* To fit multiple non-adjacent rows, hold Ctrl while selecting the required row headers, then double-click the boundary of any selected header.

The following code example shows how to fit row heights using the `autoFit` method.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/autofit-rows-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/autofit-rows-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/vue/autofit-rows-cs1" %}

### Column

The columns can be auto-fitted in the following ways:

* Double-click the right boundary of a column header to fit that column's width to its content.
* Use the `autoFit` method to fit a single column or a range of columns programmatically.
* To autofit multiple non-adjacent columns, hold Ctrl while selecting the required column headers, then double-click the boundary of any selected header.

The following code example shows how to fit column widths using the `autoFit` method.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/autofit-columns-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/autofit-columns-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/vue/autofit-columns-cs1" %}

## Changing text in column headers

Using the [`beforeCellRender`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#beforecellrender) event, you can change the text in the column headers. In that event, you can use the `e-header-cell` class to identify the header cell element and update its text value.

The following code example shows how to change the text in the column headers.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/column-header-change-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/column-header-change-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/spreadsheet/vue/column-header-change-cs1" %}

## Note

You can refer to our [Vue Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/vue-spreadsheet-editor) feature tour page for its groundbreaking feature representations.

## See Also

* [Hyperlink](./link)
* [Sorting](./sort)
* [Filtering](./filter)
