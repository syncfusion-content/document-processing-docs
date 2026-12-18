---
title: Rows and Columns in JavaScript Excel Library | Syncfusion
description: Rows and columns describe how the Syncfusion JavaScript Excel Library sets sizes and visibility in Excel worksheets.
platform: document-processing
control: Excel
documentation: ug
---

# Rows and Columns in JavaScript Excel Library

Rows and columns form the grid of a worksheet, and you can control how large they are and whether they are visible. Using the library, you can **set row heights and column widths, and hide or show rows and columns**.

## Row and Column Size

Column width and row height control how much space each column and row occupies on the sheet. Width uses Excel character units and height uses points; changing size does not create cell content by itself.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// 1-based column index: 1 = column A
sheet.setColumnWidth(1, 18);
const width = sheet.getColumnWidth(1);

// 1-based row index
sheet.setRowHeight(1, 22);
const height = sheet.getRowHeight(1);

// Save the workbook.
await workbook.save('ColumnWidthAndRowHeight.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// 1-based column index: 1 = column A
sheet.setColumnWidth(1, 18);
const width = sheet.getColumnWidth(1);

// 1-based row index
sheet.setRowHeight(1, 22);
const height = sheet.getRowHeight(1);

// Save the workbook.
await workbook.save('ColumnWidthAndRowHeight.xlsx');
{% endhighlight %}
{% endtabs %}

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Hide Rows and Columns

Hide a row or column without deleting its data, and show it again later. Row and column indexes are 1-based.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Visible';
sheet.cell('B1').value = 'Hidden column';
sheet.cell('A2').value = 'Hidden row';
sheet.cell('A3').value = 'Visible';

// Hide column B and row 2
sheet.setColumnHidden(2, true);
sheet.setRowHidden(2, true);

// Check whether they are hidden
const columnHidden = sheet.isColumnHidden(2);
const rowHidden = sheet.isRowHidden(2);

// Show them again

// Save the workbook.
await workbook.save('HideRowsAndColumns.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Visible';
sheet.cell('B1').value = 'Hidden column';
sheet.cell('A2').value = 'Hidden row';
sheet.cell('A3').value = 'Visible';

// Hide column B and row 2
sheet.setColumnHidden(2, true);
sheet.setRowHidden(2, true);

// Check whether they are hidden
const columnHidden = sheet.isColumnHidden(2);
const rowHidden = sheet.isRowHidden(2);

// Show them again

// Save the workbook.
await workbook.save('HideRowsAndColumns.xlsx');
{% endhighlight %}
{% endtabs %}

## See Also

* [Worksheets](/document-processing/excel/excel-library/javascript/worksheets)
