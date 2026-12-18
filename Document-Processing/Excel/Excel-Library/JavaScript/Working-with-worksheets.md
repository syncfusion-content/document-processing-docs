---
title: Worksheets in JavaScript Excel Library | Syncfusion
description: Add, remove, move, rename, and configure worksheets in a workbook with the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Worksheets in JavaScript Excel Library

Worksheets are the tabs inside a workbook where cells, charts, and other content live. You can open a sheet by order or name, list every sheet, and change tab order as the workbook structure grows.

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Access Worksheets

Worksheets can be opened by tab order or by name so you can target the correct sheet for reading or editing. Listing worksheets shows every sheet currently in the workbook.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();

// By index (zero-based)
const first = workbook.sheet(0);

// By name (not case sensitive)
const same = workbook.sheet('Sheet1');

// Snapshot of all sheets in tab order
const all = workbook.worksheets;

// Save the workbook.
await workbook.save('AccessWorksheets.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();

// By index (zero-based)
const first = workbook.sheet(0);

// By name (not case sensitive)
const same = workbook.sheet('Sheet1');

// Snapshot of all sheets in tab order
const all = workbook.worksheets;

// Save the workbook.
await workbook.save('AccessWorksheets.xlsx');
{% endhighlight %}
{% endtabs %}

## Manage Sheets

You can add new worksheets, reorder tabs, and remove sheets you no longer need.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();

// Add with an explicit name, or omit the name for Sheet2, Sheet3, …
const sales = workbook.addSheet('Sales');
const summary = workbook.addSheet();

// Move tab order (zero-based fromIndex, toIndex)
workbook.moveSheet(0, 1);

// Remove a sheet (the last remaining sheet cannot be removed)
workbook.removeSheet(summary);

// Save the workbook.
await workbook.save('AddRemoveAndReorderSheets.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();

// Add with an explicit name, or omit the name for Sheet2, Sheet3, …
const sales = workbook.addSheet('Sales');
const summary = workbook.addSheet();

// Move tab order (zero-based fromIndex, toIndex)
workbook.moveSheet(0, 1);

// Remove a sheet (the last remaining sheet cannot be removed)
workbook.removeSheet(summary);

// Save the workbook.
await workbook.save('AddRemoveAndReorderSheets.xlsx');
{% endhighlight %}
{% endtabs %}

N> A workbook must always keep at least one worksheet. Removing the last sheet throws an error.

## Rename a Worksheet

Renaming a worksheet updates the tab caption users see in Excel. Names must be unique in the workbook and follow Excel sheet-naming rules.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);
sheet.name = 'January';

// Save the workbook.
await workbook.save('RenameAWorksheet.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);
sheet.name = 'January';

// Save the workbook.
await workbook.save('RenameAWorksheet.xlsx');
{% endhighlight %}
{% endtabs %}

## Used and Selected Ranges

The used range reports the area from cell A1 to the last cell that contains data, which is useful before you loop over cells. You can also set the range that is selected when the workbook opens.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('B2').value = 'Start';
sheet.cell('D5').value = 'End';

// Area from A1 to the last cell that contains data
const used = sheet.usedRange;
const address = used ? used.address : undefined; // 'A1:D5'
const lastRow = sheet.lastRow; // 5
const lastColumn = sheet.lastColumn; // 4

// Select a range when the workbook opens
sheet.selectedRange = 'B2:D5';

// Save the workbook.
await workbook.save('UsedRangeAndSelection.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('B2').value = 'Start';
sheet.cell('D5').value = 'End';

// Area from A1 to the last cell that contains data
const used = sheet.usedRange;
const address = used ? used.address : undefined; // 'A1:D5'
const lastRow = sheet.lastRow; // 5
const lastColumn = sheet.lastColumn; // 4

// Select a range when the workbook opens
sheet.selectedRange = 'B2:D5';

// Save the workbook.
await workbook.save('UsedRangeAndSelection.xlsx');
{% endhighlight %}
{% endtabs %}

## See Also

* [Rows and Columns](/document-processing/excel/excel-library/javascript/worksheet/rows-and-columns)
* [Freeze Panes](/document-processing/excel/excel-library/javascript/worksheet/freeze-panes)
* [Show or Hide](/document-processing/excel/excel-library/javascript/worksheet/show-or-hide)
* [Cells](working-with-cells)
* [Page Setup](working-with-page-setup)
* [Named Ranges](working-with-named-ranges)
