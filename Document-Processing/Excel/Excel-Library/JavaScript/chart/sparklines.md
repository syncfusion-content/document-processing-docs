---
title: Sparklines in JavaScript Excel Library | Syncfusion
description: Sparklines describe how the Syncfusion JavaScript Excel Library adds and formats sparklines in Excel worksheets.
platform: document-processing
control: Excel
documentation: ug
---

# Sparklines in JavaScript Excel Library

Sparklines are small charts that fit inside a single cell and show the trend of a row or column of data. Using the library, you can **add sparkline groups, choose the sparkline type, and format the sparklines**.

Sparklines are organized in groups: all sparklines in a group share the same type, colors, and display settings. Add a group with `sheet.sparklineGroups.add()`, set `sparklineType` to `'line'`, `'column'`, or `'stacked100'` (win/loss), and add sparklines with `group.sparklines.add(dataRange, referenceRange)`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:E4
const rows = [
  ['Product', 'Q1', 'Q2', 'Q3', 'Trend'],
  ['Laptops', 120, 150, 90, ''],
  ['Phones', 80, 60, 110, ''],
  ['Tablets', 40, 55, 70, ''],
];
rows.forEach((row, r) => {
  row.forEach((value, c) => {
    const cell = sheet.cell(r + 1, c + 1);
    if (typeof value === 'number') {
      cell.number = value;
    } else if (value !== '') {
      cell.value = value;
    }
  });
});

const group = sheet.sparklineGroups.add();
group.sparklineType = 'line';
group.showMarkers = true;
group.showHighPoint = true;
group.showLowPoint = true;
group.sparklineColor = { rgbColor: '#2F5597' };
group.highPointColor = { rgbColor: '#00B050' };
group.lowPointColor = { rgbColor: '#C00000' };

// One sparkline per row of B2:D4, placed in E2:E4
group.sparklines.add('B2:D4', 'E2:E4');

// Save the workbook.
await workbook.save('Sparklines.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:E4
const rows = [
  ['Product', 'Q1', 'Q2', 'Q3', 'Trend'],
  ['Laptops', 120, 150, 90, ''],
  ['Phones', 80, 60, 110, ''],
  ['Tablets', 40, 55, 70, ''],
];
rows.forEach((row, r) => {
  row.forEach((value, c) => {
    const cell = sheet.cell(r + 1, c + 1);
    if (typeof value === 'number') {
      cell.number = value;
    } else if (value !== '') {
      cell.value = value;
    }
  });
});

const group = sheet.sparklineGroups.add();
group.sparklineType = 'line';
group.showMarkers = true;
group.showHighPoint = true;
group.showLowPoint = true;
group.sparklineColor = { rgbColor: '#2F5597' };
group.highPointColor = { rgbColor: '#00B050' };
group.lowPointColor = { rgbColor: '#C00000' };

// One sparkline per row of B2:D4, placed in E2:E4
group.sparklines.add('B2:D4', 'E2:E4');

// Save the workbook.
await workbook.save('Sparklines.xlsx');
{% endhighlight %}
{% endtabs %}

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

* `add(dataRange, referenceRange)` creates one sparkline per row of the data range. Pass `true` as the third argument to create one per column.
* `displayAxis`, `displayHiddenCells`, `plotRightToLeft`, `showFirstPoint`, `showLastPoint`, `showHighPoint`, `showLowPoint`, `showNegativePoint`, and `showMarkers` turn on axis and point highlights. Each has a matching color property such as `firstPointColor`, `negativePointColor`, or `markersColor`, and `axisColor` colors the axis.
* `verticalAxisMinimum` and `verticalAxisMaximum` accept `{ type: 'auto' | 'same' | 'custom', customValue }`.
* `displayEmptyCellsAs` is `'gap'`, `'zero'`, or `'span'`.
* `lineWeight` sets the thickness of line sparklines.
* Use `group.sparklines.count`, `get(index)`, `toArray()`, and `remove(sparkline)` to manage sparklines, and `sparklineGroups.remove(group)` or `removeAt(index)` to remove a group.

## See Also

* [Charts](/document-processing/excel/excel-library/javascript/charts)
