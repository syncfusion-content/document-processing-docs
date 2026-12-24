---
layout: post
title: Cell Range in JavaScript Spreadsheet | Syncfusion
description: Cell range in JavaScript Spreadsheet enables selecting, accessing, and managing groups of cells efficiently for data entry and manipulation.
platform: document-processing
control: Cell range
documentation: ug
---

# Cell range in JavaScript Spreadsheet 

A group of cells in a sheet is known as a cell range.

## Wrap text

Wrap text allows you to display large content as multiple lines in a single cell. By default, wrap text support is enabled. Use the [`allowWrap`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#allowwrap) property to enable or disable wrap text support in the Spreadsheet.

You can apply wrap text to or remove it from a cell or range of cells in one of the following ways:

* Using the `wrap` property in `cell`, you can enable or disable wrap text on a cell at initial load.
* Select or deselect the wrap button from the ribbon toolbar to apply wrap text to or remove it from the selected range.
* Using the [`wrap`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#wrap) method, you can apply or remove wrap text once the component is loaded.

The following code example shows the wrap text functionality in the Spreadsheet.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/spreadsheet/javascript-es5/wrap-text-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/spreadsheet/javascript-es5/wrap-text-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/javascript-es5/wrap-text-cs1" %}

### Limitations of Wrap text

The following features have some limitations in wrap text:

* Sorting with wrap text applied data.
* Merge with wrap text.

## Merge cells

Merging cells allows users to span two or more cells in the same row or column into a single cell. When cells with multiple values are merged, the top-leftmost cell data becomes the data for the merged cell. By default, the merge cells option is enabled. Use the [`allowMerge`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#allowmerge) property to enable or disable the merge cells option in the Spreadsheet.

You can merge a range of cells in the following ways:

* Set the `rowSpan` and `colSpan` properties in `cell` to merge a specified number of cells at initial load.
* Select the range of cells and apply merge by selecting the desired option from the ribbon toolbar.
* Use the [`merge`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#merge) method to merge the range of cells once the component is loaded.

The available merge options in spreadsheet are:

| Type | Action |
|-------|---------|
| Merge All | Combines all the cells in a range in to a single cell (default). |
| Merge Horizontally | Combines cells in a range as row-wise. |
| Merge Vertically | Combines cells in a range as column-wise. |
| UnMerge | Splits the merged cells into multiple cells. |

The following code example shows the merge cells operation in the Spreadsheet.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/spreadsheet/javascript-es5/merge-cells-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/spreadsheet/javascript-es5/merge-cells-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/javascript-es5/merge-cells-cs1" %}

### Limitations of Merge

The following features have limitations in Merge:

* Merge with filter.
* Merge with wrap text.

## Data Validation

Data Validation is used to restrict the user from entering invalid data. You can use the [`allowDataValidation`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#allowdatavalidation) property to enable or disable data validation.

> The default value for the `allowDataValidation` property is `true`.

### Apply Validation

You can apply data validation to restrict the type of data or the values that users enter into a cell.

You can apply data validation in using one of the following ways:

* Select the Data tab in the Ribbon toolbar, and then choose the Data Validation item.
* Use the [`addDataValidation()`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#adddatavalidation) method programmatically.

### Clear Validation

The clear validation feature is used to remove data validations from the specified ranges or the whole worksheet.

You can clear a data validation rule in one of the following ways:

* Select the Data tab in the Ribbon toolbar, and then choose the Clear Validation item.
* Use the [`removeDataValidation()`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#removedatavalidation) method programmatically.

### Highlight Invalid Data

Highlight invalid data feature is used to highlight the previously entered invalid values.

You can highlight invalid data in one of the following ways:

* Select the Data tab in the Ribbon toolbar, and then choose the Highlight Invalid Data item.
* Use the [`addInvalidHighlight()`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#addinvalidhighlight) method programmatically.

### Clear Highlighted Invalid Data

Clear highlight feature is used to remove the highlight from invalid cells.

You can clear the highlighted invalid data in the following ways:

* Select the Data tab in the Ribbon toolbar, and then choose the Clear Highlight item.
* Use the [`removeInvalidHighlight()`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#removeinvalidhighlight) method programmatically.
{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/spreadsheet/javascript-es5/data-validation-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/spreadsheet/javascript-es5/data-validation-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/javascript-es5/data-validation-cs1" %}

### Custom Data validation

The Spreadsheet supports custom data validation, allowing users to define their own validation rules for specific cells or ranges. This feature enables you to set conditions that the entered data must meet, making it particularly useful when predefined validation options, such as numbers, dates, or lists, are insufficient.

With custom validation, you can enforce rules using logical expressions or formulas, ensuring that only valid data is entered into the Spreadsheet.

For example, consider a scenario where you want to ensure that a cell contains a number between 10 and 100. To achieve this, define a validation rule using a formula that checks if the entered value is greater than 10 and less than 100. The formula for this validation is `=AND(A1>10, A1<100)`, where `A1` refers to the cell being validated.

When this rule is applied, the Spreadsheet evaluates the entered value against the formula. If a user enters a value outside the specified range, an alert notifies them of the invalid input. This helps users correct errors efficiently and ensures that only desired values are accepted.

You can apply custom data validation using two methods.

* The first is through the Data Validation dialog in the Ribbon toolbar. Navigate to the Data tab, select the Data Validation option, and choose the Custom type from the Allow dropdown menu.
* The second method is programmatically, using the [`addDataValidation()`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#adddatavalidation) method, which allows developers to set custom rules dynamically via code.

The following code example demonstrates how to add custom data validation with a formula in a Spreadsheet.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/spreadsheet/javascript-es5/data-validation-cs3/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/spreadsheet/javascript-es5/data-validation-cs3/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/javascript-es5/data-validation-cs3" %}

### Limitations of Data validation

The following features have some limitations in Data Validation:

* Entire row data validation.
* Insert row between the data validation.
* Copy/paste with data validation.
* Delete cells between data validation applied range.

## Auto Fill

Auto Fill is used to fill cells with data based on adjacent cells. It also follows a pattern from adjacent cells if available. There is no need to enter repeated data manually. You can use the [`allowAutoFill`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#allowautofill) property to enable/disable auto fill support. You can also use the [`showFillOptions`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet/autoFillSettings#showfilloptions) property to enable/disable the fill options and the [`fillType`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet/autoFillSettings#filltype) property to change the default auto fill option, both of which are available in [`autoFillSettings`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#autofillsettings).

You can do this in one of the following ways:

* Using the AutoFillOptions menu, which opens when you drag the fill handle of a cell.
* Use the [`autoFill()`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#autofill) method programmatically.

The available parameters in the `autoFill()` method are:

| Parameter | Type | Description |
|-----|------|----|
| fillRange | `string` | Specifies the fill range. |
| dataRange | `string` | Specifies the data range. |
| direction | `AutoFillDirection` | Specifies the direction (`Up`, `Right`, `Down`, `Left`) to be filled. |
| fillType | `AutoFillType` | Specifies the fill type (`CopyCells`, `FillSeries`, `FillFormattingOnly`, `FillWithoutFormatting`) for the auto fill action. |


In Auto Fill, we have the following options:

* Copy Cells
* Fill Series
* Fill Formatting Only
* Fill Without Formatting

>* The default auto fill option is `FillSeries` which can be referred from `fillType` property.

### Copy Cells

To copy the selected cell content to adjacent cells, you can do this in one of the following ways:

* Use the fill handle to select the adjacent cell range and select the `Copy Cells` option in the AutoFillOptions menu to fill the adjacent cells.
* Use `CopyCells` as the fill type in the `autoFill` method to fill the adjacent cells.


### Fill Series

To fill a series of numbers, characters, or dates based on the selected cell content to the adjacent cells with their formats, you can do this in one of the following ways:

* Use the fill handle to select the adjacent cell range and select the `Fill Series` option in the AutoFillOptions menu to fill the adjacent cells.
* Use `FillSeries` as the fill type in the `autoFill` method to fill the adjacent cells.


### Fill Formatting Only

To fill the cell style and number formatting based on the selected cell content to the adjacent cells without their content, you can do this in one of the following ways:

* Use the fill handle to select the adjacent cell range and select the `Fill Formatting Only` option in the AutoFillOptions menu to fill the adjacent cells.
* Use `FillFormattingOnly` as the fill type in the `autoFill` method to fill the adjacent cells.


### Fill Without Formatting

To fill a series of numbers, characters, or dates based on the selected cells to the adjacent cells without their formats, you can do this in one of the following ways:

* Use the fill handle to select the adjacent cell range and select the `Fill Without Formatting` option in the AutoFillOptions menu to fill the adjacent cells.
* Use `FillWithoutFormatting` as the fill type in the `autoFill` method to fill the adjacent cells.


### AutoFill by Double-Clicking

To automatically fill the cells based on the adjacent column's data range by double-clicking the fill handle.

You can do this by following the below steps,

* Select the cell containing the data or formula to be filled.
* Double-click the fill handle at the bottom-right corner of the selected cell to automatically fill the adjacent cells based on the data range.

In the following sample, you can enable/disable the fill option on the button click event by using the `showFillOptions` property in `autoFillSettings`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/spreadsheet/javascript-es5/autofill-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/spreadsheet/javascript-es5/autofill-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/javascript-es5/autofill-cs1" %}

### Limitations of Autofill

The following features have some limitations in Autofill:

* Flash Fill option in Autofill feature.
* Fill with Conditional Formatting applied cells.

## Clear

Clear feature helps you to clear the cell contents (formulas and data), formats (including number formats, conditional formats, and borders) in a spreadsheet. When you apply clear all, both the contents and the formats will be cleared simultaneously.

### Apply Clear Feature

You can apply the clear feature in one of the following ways:

* Select the clear icon in the ribbon toolbar under the Home tab.
* Use the [`clear()`](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#clear) method to clear the values.

Clear has the following types in the Spreadsheet:

| Options | Uses |
|-----|------|
| `Clear All` | Used to clear all contents, formats, and hyperlinks.  |
| `Clear Formats` | Used to clear the formats (including number formats, conditional formats, and borders) in a cell. |
| `Clear Contents` | Used to clear the contents (formulas and data) in a cell. |
| `Clear Hyperlinks` | Used to clear the hyperlink in a cell. |

### Methods

Clear the cell contents and formats in the Spreadsheet document by using the [clear](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#clear) method. The [clear](https://ej2.syncfusion.com/javascript/documentation/api/spreadsheet#clear) method has `type` and `range` as parameters. The following code example shows how to clear the cell contents and formats in the button click event.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/spreadsheet/javascript-es5/clear-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/spreadsheet/javascript-es5/clear-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/javascript-es5/clear-cs1" %}

## See Also

* [Rows and columns](./rows-and-columns)
* [Formatting](./formatting)
* [Hyperlink](./link)
* [Sorting](./sort)
* [Filtering](./filter)
