---
title: Values and Dates in JavaScript Excel Library | Syncfusion
description: Set cell values, dates, and cell errors with the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Values and Dates in JavaScript Excel Library

Write values, dates, and error values to cells.

## Set Values

Cell values can be text, numbers, booleans, errors, or empty. Setting a value replaces any formula on that cell, and plain text is not treated as a formula unless you set a formula explicitly.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Product';
sheet.cell('B1').value = 42;
sheet.cell('C1').value = true;
sheet.cell('D1').value = null; // clear

// Typed helpers
sheet.cell('A2').text = 'Name';
sheet.cell('B2').number = 19.5;

// Save the workbook.
await workbook.save('SetValues.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Product';
sheet.cell('B1').value = 42;
sheet.cell('C1').value = true;
sheet.cell('D1').value = null; // clear

// Typed helpers
sheet.cell('A2').text = 'Name';
sheet.cell('B2').number = 19.5;

// Save the workbook.
await workbook.save('SetValues.xlsx');
{% endhighlight %}
{% endtabs %}

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Dates

Date values are stored as Excel serial numbers and shown with a date-time display format. Reading and writing dates this way keeps calendar values compatible with Excel.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').dateTime = new Date(2026, 2, 25, 14, 30);
const when = sheet.cell('A1').dateTime;

// Save the workbook.
await workbook.save('Dates.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').dateTime = new Date(2026, 2, 25, 14, 30);
const when = sheet.cell('A1').dateTime;

// Save the workbook.
await workbook.save('Dates.xlsx');
{% endhighlight %}
{% endtabs %}

N> Date serial conversion respects `workbook.date1904`.

## Cell Errors

Cells can store known Excel error codes, such as `#N/A`. Detecting error values when you read a cell helps you handle missing or invalid results without treating them as ordinary text.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, isCellError } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = { type: 'error', code: '#N/A' };

const v = sheet.cell('A1').value;
if (isCellError(v)) {
  console.log(v.code);
}

// Save the workbook.
await workbook.save('CellErrors.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, isCellError } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = { type: 'error', code: '#N/A' };

const v = sheet.cell('A1').value;
if (isCellError(v)) {
  console.log(v.code);
}

// Save the workbook.
await workbook.save('CellErrors.xlsx');
{% endhighlight %}
{% endtabs %}

## See Also

* [Cells](/document-processing/excel/excel-library/javascript/working-with-cells)
