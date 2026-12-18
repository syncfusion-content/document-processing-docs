---
title: Excel to CSV Conversion in JavaScript Excel Library | Syncfusion
description: Convert an Excel worksheet to a CSV file or CSV bytes with the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Excel to CSV Conversion in JavaScript Excel Library

Excel to CSV conversion saves a worksheet as comma-separated values through the same `save` method used for XLSX. The file extension (or the `format` option) selects the format.

A CSV file contains values only, as a spreadsheet displays them: numbers and dates use their number format, booleans appear as `True` / `False`, errors as their code, and formulas as their saved result (formulas are not recalculated). Hidden rows and columns are included. Styles, merged cells, formulas, images, charts, and other sheets are not saved. The file is UTF-8 without a byte order mark.

## Export the Active Worksheet

Saving a workbook to a path that ends in `.csv` exports the active worksheet. This requires Node.js.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = await Workbook.open('./Sales.xlsx');

await workbook.save('./Sales.csv');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = await Workbook.open('./Sales.xlsx');

await workbook.save('./Sales.csv');
{% endhighlight %}
{% endtabs %}

## Export a Specific Worksheet

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = await Workbook.open('./Sales.xlsx');

await workbook.sheet('Totals').save('./Totals.csv');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = await Workbook.open('./Sales.xlsx');

await workbook.sheet('Totals').save('./Totals.csv');
{% endhighlight %}
{% endtabs %}

## Change the Delimiter

The `delimiter` option defaults to a comma. It must be a single character and cannot be a carriage return or line feed.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = await Workbook.open('./Sales.xlsx');

await workbook.save('./Sales-eu.csv', { delimiter: ';' });
await workbook.sheet('Totals').save('./Totals-eu.csv', { delimiter: ';' });
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = await Workbook.open('./Sales.xlsx');

await workbook.save('./Sales-eu.csv', { delimiter: ';' });
await workbook.sheet('Totals').save('./Totals-eu.csv', { delimiter: ';' });
{% endhighlight %}
{% endtabs %}

## Export in a Browser

A browser has no file system, so use the form that returns bytes and download them as a `Blob`. `workbook.save({ format: 'csv' })` returns the active worksheet, and `worksheet.save()` returns that worksheet.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
const bytes = await workbook.save({ format: 'csv' }); // or: await workbook.sheet(0).save()
const blob = new Blob([bytes], { type: 'text/csv;charset=utf-8' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'output.csv';
link.click();
URL.revokeObjectURL(link.href);
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
const bytes = await workbook.save({ format: 'csv' }); // or: await workbook.sheet(0).save()
const blob = new Blob([bytes], { type: 'text/csv;charset=utf-8' });
const link = document.createElement('a');
link.href = URL.createObjectURL(blob);
link.download = 'output.csv';
link.click();
URL.revokeObjectURL(link.href);
{% endhighlight %}
{% endtabs %}

N> `Worksheet.save` accepts only `.csv` paths. Passing `delimiter` for an XLSX save, an invalid delimiter, or a `format` that disagrees with the file extension throws an error, and no file is created. CSV is never encrypted, even when `passwordToOpen` is set.

## See Also

* [JavaScript Excel Library overview](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/overview)
* [Workbooks](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/create-and-open-excel-files)
* [Excel to CSV Conversion in .NET Excel Library](https://help.syncfusion.com/document-processing/excel/conversions/excel-to-csv/net/excel-to-csv-conversion)
