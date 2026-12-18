---
title: Ranges and Properties in JavaScript Excel Library | Syncfusion
description: Cell ranges and properties describe how the Syncfusion JavaScript Excel Library works with ranges, cell properties, and cell content.
platform: document-processing
control: Excel
documentation: ug
---

# Ranges and Properties in JavaScript Excel Library

A range is a group of adjacent cells that you can address together, and cell properties describe how a cell is stored. Using the library, you can **work with cell ranges, read and set cell properties, and clear cell content**.

## Ranges

A range is a block of cells that you address as `A1:C3`. Use `sheet.range()` to read its bounds, check whether it is merged, and merge or unmerge it. Row and column numbers in the bounds are 1-based.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

const range = sheet.range('B2:D4');

const address = range.address; // 'B2:D4'
const firstRow = range.firstRow; // 2
const lastRow = range.lastRow; // 4
const firstColumn = range.firstColumn; // 2
const lastColumn = range.lastColumn; // 4

// Merge the range, then check it
range.merge();
const merged = range.isMerged;

// Save the workbook.
await workbook.save('Ranges.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

const range = sheet.range('B2:D4');

const address = range.address; // 'B2:D4'
const firstRow = range.firstRow; // 2
const lastRow = range.lastRow; // 4
const firstColumn = range.firstColumn; // 2
const lastColumn = range.lastColumn; // 4

// Merge the range, then check it
range.merge();
const merged = range.isMerged;

// Save the workbook.
await workbook.save('Ranges.xlsx');
{% endhighlight %}
{% endtabs %}

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Cell Properties

A cell reports its address, its merge span, and whether it is locked. Use `text`, `number`, and `dateTime` to read a value as a specific type, and `value` to read any value. A typed getter returns `null` when the cell does not hold that type.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Report';
sheet.cell('B1').number = 42;
sheet.range('A3:C3').merge();

const cell = sheet.cell('B1');
const address = cell.address; // 'B1'
const asNumber = cell.number; // 42
const asText = cell.text; // null, because the cell holds a number
const locked = cell.isLocked;

const merged = sheet.cell('A3');
const columns = merged.colSpan; // 3
const rows = merged.rowSpan; // 1

// Save the workbook.
await workbook.save('CellProperties.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Report';
sheet.cell('B1').number = 42;
sheet.range('A3:C3').merge();

const cell = sheet.cell('B1');
const address = cell.address; // 'B1'
const asNumber = cell.number; // 42
const asText = cell.text; // null, because the cell holds a number
const locked = cell.isLocked;

const merged = sheet.cell('A3');
const columns = merged.colSpan; // 3
const rows = merged.rowSpan; // 1

// Save the workbook.
await workbook.save('CellProperties.xlsx');
{% endhighlight %}
{% endtabs %}

## Clear Cell Content

Clearing a cell removes its value and formula while leaving formatting in place. Hyperlinks are not removed by a content clear, so links must be cleared separately when needed.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Temp';
sheet.cell('A1').clear();

// Save the workbook.
await workbook.save('ClearCellContent.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Temp';
sheet.cell('A1').clear();

// Save the workbook.
await workbook.save('ClearCellContent.xlsx');
{% endhighlight %}
{% endtabs %}

## See Also

* [Cells](/document-processing/excel/excel-library/javascript/working-with-cells)
