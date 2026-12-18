---
title: Icon Sets in JavaScript Excel Library | Syncfusion
description: Icon sets describe how the Syncfusion JavaScript Excel Library adds icons to ranges based on thresholds in Excel worksheets.
platform: document-processing
control: Excel
documentation: ug
---

# Icon Sets in JavaScript Excel Library

An icon set places an icon in each cell based on thresholds. Using the library, you can **choose the icon family and set a threshold for each icon**.

Choose the icon family with `iconSetType`, and set `iconCriteria` with one threshold for each icon, from lowest to highest.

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

// Three traffic lights
const traffic = sheet.conditionalFormats.add('A2:A20');
traffic.type = 'iconSet';
traffic.iconSet.iconSetType = '3TrafficLights1';
traffic.iconSet.iconCriteria = [
  { type: 'percent', value: '0' },
  { type: 'percent', value: '33' },
  { type: 'percent', value: '67' },
];

// Four arrows with fixed number thresholds
const arrows = sheet.conditionalFormats.add('B2:B20');
arrows.type = 'iconSet';
arrows.iconSet.iconSetType = '4Arrows';
arrows.iconSet.iconCriteria = [
  { type: 'number', value: '0' },
  { type: 'number', value: '25' },
  { type: 'number', value: '50' },
  { type: 'number', value: '75' },
];

// Save the workbook.
await workbook.save('IconSet.xlsx');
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

// Three traffic lights
const traffic = sheet.conditionalFormats.add('A2:A20');
traffic.type = 'iconSet';
traffic.iconSet.iconSetType = '3TrafficLights1';
traffic.iconSet.iconCriteria = [
  { type: 'percent', value: '0' },
  { type: 'percent', value: '33' },
  { type: 'percent', value: '67' },
];

// Four arrows with fixed number thresholds
const arrows = sheet.conditionalFormats.add('B2:B20');
arrows.type = 'iconSet';
arrows.iconSet.iconSetType = '4Arrows';
arrows.iconSet.iconCriteria = [
  { type: 'number', value: '0' },
  { type: 'number', value: '25' },
  { type: 'number', value: '50' },
  { type: 'number', value: '75' },
];

// Save the workbook.
await workbook.save('IconSet.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Icon Sets output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/icon-sets.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

The `iconSetType` property accepts the following families:

| Icons per cell | Values |
|---|---|
| 3 | `3Arrows`, `3ArrowsGray`, `3Flags`, `3TrafficLights1`, `3TrafficLights2`, `3Signs`, `3Symbols`, `3Symbols2`, `3Stars`, `3Triangles` |
| 4 | `4Arrows`, `4ArrowsGray`, `4RedToBlack`, `4Rating`, `4TrafficLights` |
| 5 | `5Arrows`, `5ArrowsGray`, `5Rating`, `5Quarters`, `5Boxes` |

## See Also

* [Conditional Formatting](/document-processing/excel/excel-library/javascript/conditional-formatting)
