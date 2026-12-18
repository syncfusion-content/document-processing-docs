---
title: Data Bars in JavaScript Excel Library | Syncfusion
description: Data bars describe how the Syncfusion JavaScript Excel Library adds in-cell bars to ranges in Excel worksheets.
platform: document-processing
control: Excel
documentation: ug
---

# Data Bars in JavaScript Excel Library

A data bar draws an in-cell bar whose length reflects the cell value. Using the library, you can **set the bar color, value range, bar length, border, direction, and axis**.

Use the `dataBar` properties to set the bar color, the values that the shortest and longest bars represent, the bar lengths, the border, the direction, and how negative values and the axis are drawn.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:A11
const data = [
  ['Score'],
  [42],
  [87],
  [15],
  [63],
  [91],
  [28],
  [55],
  [74],
  [36],
  [68],
];
data.forEach((row, r) => {
  row.forEach((value, c) => {
    const cell = sheet.cell(r + 1, c + 1);
    if (typeof value === 'number') {
      cell.number = value;
    } else {
      cell.value = value;
    }
  });
});

const rule = sheet.conditionalFormats.add('A2:A20');
rule.type = 'dataBar';

const bar = rule.dataBar;
bar.barColor = { rgb: 'FF638EC6' };
bar.minPoint = { type: 'number', value: '0' };
bar.maxPoint = { type: 'number', value: '100' };
bar.minLength = 10;
bar.maxLength = 90;
bar.gradient = false;
bar.showValue = true;

// Border
bar.hasBorder = true;
bar.borderColor = { rgb: 'FF2F5597' };

// Direction: 'context', 'leftToRight', or 'rightToLeft'
bar.dataBarDirection = 'leftToRight';

// Negative values and axis
bar.negativeBarColorSameAsPositive = false;
bar.negativeFillColor = { rgb: 'FFFF0000' };
bar.dataBarAxisPosition = 'middle';
bar.barAxisColor = { rgb: 'FF000000' };

// Save the workbook.
await workbook.save('DataBar.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:A11
const data = [
  ['Score'],
  [42],
  [87],
  [15],
  [63],
  [91],
  [28],
  [55],
  [74],
  [36],
  [68],
];
data.forEach((row, r) => {
  row.forEach((value, c) => {
    const cell = sheet.cell(r + 1, c + 1);
    if (typeof value === 'number') {
      cell.number = value;
    } else {
      cell.value = value;
    }
  });
});

const rule = sheet.conditionalFormats.add('A2:A20');
rule.type = 'dataBar';

const bar = rule.dataBar;
bar.barColor = { rgb: 'FF638EC6' };
bar.minPoint = { type: 'number', value: '0' };
bar.maxPoint = { type: 'number', value: '100' };
bar.minLength = 10;
bar.maxLength = 90;
bar.gradient = false;
bar.showValue = true;

// Border
bar.hasBorder = true;
bar.borderColor = { rgb: 'FF2F5597' };

// Direction: 'context', 'leftToRight', or 'rightToLeft'
bar.dataBarDirection = 'leftToRight';

// Negative values and axis
bar.negativeBarColorSameAsPositive = false;
bar.negativeFillColor = { rgb: 'FFFF0000' };
bar.dataBarAxisPosition = 'middle';
bar.barAxisColor = { rgb: 'FF000000' };

// Save the workbook.
await workbook.save('DataBar.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Data Bars output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/data-bars.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## See Also

* [Conditional Formatting](/document-processing/excel/excel-library/javascript/conditional-formatting)
