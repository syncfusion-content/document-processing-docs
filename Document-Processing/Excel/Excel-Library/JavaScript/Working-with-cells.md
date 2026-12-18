---
title: Cells in JavaScript Excel Library | Syncfusion
description: Read and write cell values, dates, errors, and clear cells with the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Cells in JavaScript Excel Library

Cells hold values, formulas, and formatting on a worksheet. You can address a cell by A1 notation or by 1-based row and column position; reading an empty address still gives you a cell you can write to.

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Get a Cell

You can address any cell by A1 notation or by row and column position. Reading an empty address still gives you a cell to work with so you can set values or formatting as needed.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// A1 address
const a1 = sheet.cell('A1');

// 1-based row, column (row 2, column 3 = C2)
const c2 = sheet.cell(2, 3);

// Alias
const b2 = sheet.getCell('B2');

console.log(a1.address); // 'A1'

// Save the workbook.
await workbook.save('GetACell.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// A1 address
const a1 = sheet.cell('A1');

// 1-based row, column (row 2, column 3 = C2)
const c2 = sheet.cell(2, 3);

// Alias
const b2 = sheet.getCell('B2');

console.log(a1.address); // 'A1'

// Save the workbook.
await workbook.save('GetACell.xlsx');
{% endhighlight %}
{% endtabs %}

## See Also

* [Values and Dates](/document-processing/excel/excel-library/javascript/cells/values-and-dates)
* [Ranges and Properties](/document-processing/excel/excel-library/javascript/cells/ranges-and-properties)
* [Formulas](working-with-formulas)
* [Cell Formatting](working-with-cell-formatting)
* [Named Ranges](working-with-named-ranges)
* [Hyperlinks](working-with-hyperlinks)
