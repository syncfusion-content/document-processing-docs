---
title: Color Scales in JavaScript Excel Library | Syncfusion
description: Color scales describe how the Syncfusion JavaScript Excel Library shades cells by value in Excel worksheets.
platform: document-processing
control: Excel
documentation: ug
---

# Color Scales in JavaScript Excel Library

A color scale shades each cell by its value. Using the library, you can **create two-color and three-color scales and set the type, value, and color of each point**.

Use three points for a lowest, middle, and highest color, or remove the middle point for a two-color scale. Each point has a `type` (`lowestValue`, `highestValue`, `number`, `percent`, `percentile`, or `formula`), a `value` for types that need one, and a `color`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:B11
const data = [
  ['Score', 'Rate'],
  [42, 20],
  [87, 45],
  [15, 20],
  [63, 80],
  [91, 35],
  [28, 60],
  [55, 45],
  [74, 95],
  [36, 10],
  [68, 80],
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

// Three-color scale: red, yellow, green
const threeColor = sheet.conditionalFormats.add('A2:A20');
threeColor.type = 'colorScale';
threeColor.colorScale.minPoint = { type: 'lowestValue', color: { rgb: 'FFF8696B' } };
threeColor.colorScale.midPoint = { type: 'percentile', value: '50', color: { rgb: 'FFFFEB84' } };
threeColor.colorScale.maxPoint = { type: 'highestValue', color: { rgb: 'FF63BE7B' } };

// Two-color scale: white to blue, with fixed bounds
const twoColor = sheet.conditionalFormats.add('B2:B20');
twoColor.type = 'colorScale';
twoColor.colorScale.minPoint = { type: 'number', value: '0', color: { rgb: 'FFFFFFFF' } };
twoColor.colorScale.midPoint = undefined;
twoColor.colorScale.maxPoint = { type: 'number', value: '100', color: { rgb: 'FF5A8AC6' } };

// Save the workbook.
await workbook.save('ColorScale.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:B11
const data = [
  ['Score', 'Rate'],
  [42, 20],
  [87, 45],
  [15, 20],
  [63, 80],
  [91, 35],
  [28, 60],
  [55, 45],
  [74, 95],
  [36, 10],
  [68, 80],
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

// Three-color scale: red, yellow, green
const threeColor = sheet.conditionalFormats.add('A2:A20');
threeColor.type = 'colorScale';
threeColor.colorScale.minPoint = { type: 'lowestValue', color: { rgb: 'FFF8696B' } };
threeColor.colorScale.midPoint = { type: 'percentile', value: '50', color: { rgb: 'FFFFEB84' } };
threeColor.colorScale.maxPoint = { type: 'highestValue', color: { rgb: 'FF63BE7B' } };

// Two-color scale: white to blue, with fixed bounds
const twoColor = sheet.conditionalFormats.add('B2:B20');
twoColor.type = 'colorScale';
twoColor.colorScale.minPoint = { type: 'number', value: '0', color: { rgb: 'FFFFFFFF' } };
twoColor.colorScale.midPoint = undefined;
twoColor.colorScale.maxPoint = { type: 'number', value: '100', color: { rgb: 'FF5A8AC6' } };

// Save the workbook.
await workbook.save('ColorScale.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Color Scales output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/color-scales.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## See Also

* [Conditional Formatting](/document-processing/excel/excel-library/javascript/conditional-formatting)
