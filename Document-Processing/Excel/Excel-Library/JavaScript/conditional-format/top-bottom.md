---
title: Top and Bottom in JavaScript Excel Library | Syncfusion
description: Top and bottom rules describe how the Syncfusion JavaScript Excel Library formats the highest, lowest, and above or below average values.
platform: document-processing
control: Excel
documentation: ug
---

# Top and Bottom in JavaScript Excel Library

Top and bottom rules format the cells that hold the highest or lowest values, or the values above or below the average. Using the library, you can **format the highest and lowest values and the values above or below the average**.

## Top and Bottom Rules

A top or bottom rule highlights the highest or lowest values in a range. Set `rank` to the number of items or the percentage, set `percent` to switch between items and percent, and set `bottom` to `true` to select the lowest values instead of the highest.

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

const format = {
  font: { bold: true },
  fill: { patternType: 'solid', fgColor: { rgb: 'FFC6EFCE' } },
};

// Top 3 items
const top3 = sheet.conditionalFormats.add('A2:A20');
top3.type = 'top10';
top3.rank = 3;
top3.percent = false;
top3.bottom = false;
top3.format = format;

// Bottom 10 percent
const bottom = sheet.conditionalFormats.add('B2:B20');
bottom.type = 'top10';
bottom.rank = 10;
bottom.percent = true;
bottom.bottom = true;
bottom.format = format;

// Save the workbook.
await workbook.save('TopAndBottomRules.xlsx');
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

const format = {
  font: { bold: true },
  fill: { patternType: 'solid', fgColor: { rgb: 'FFC6EFCE' } },
};

// Top 3 items
const top3 = sheet.conditionalFormats.add('A2:A20');
top3.type = 'top10';
top3.rank = 3;
top3.percent = false;
top3.bottom = false;
top3.format = format;

// Bottom 10 percent
const bottom = sheet.conditionalFormats.add('B2:B20');
bottom.type = 'top10';
bottom.rank = 10;
bottom.percent = true;
bottom.bottom = true;
bottom.format = format;

// Save the workbook.
await workbook.save('TopAndBottomRules.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Top and Bottom Rules output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/top-and-bottom-rules.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Above and Below Average

An average rule highlights values that are above or below the average of the range. Set `aboveAverage` to choose the direction, set `equalAverage` to include values equal to the average, and set `stdDev` to compare against a number of standard deviations from the average.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:C11
const data = [
  ['Score', 'Rate', 'Index'],
  [42, 20, 50],
  [87, 45, 52],
  [15, 20, 48],
  [63, 80, 95],
  [91, 35, 5],
  [28, 60, 51],
  [55, 45, 49],
  [74, 95, 50],
  [36, 10, 53],
  [68, 80, 47],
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

const format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFDDEBF7' } },
};

// Above average
const above = sheet.conditionalFormats.add('A2:A20');
above.type = 'aboveAverage';
above.aboveAverage = true;
above.equalAverage = false;
above.format = format;

// Below or equal to average
const below = sheet.conditionalFormats.add('B2:B20');
below.type = 'aboveAverage';
below.aboveAverage = false;
below.equalAverage = true;
below.format = format;

// More than one standard deviation above the average
const deviation = sheet.conditionalFormats.add('C2:C20');
deviation.type = 'aboveAverage';
deviation.aboveAverage = true;
deviation.stdDev = 1;
deviation.format = format;

// Save the workbook.
await workbook.save('AboveAndBelowAverage.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:C11
const data = [
  ['Score', 'Rate', 'Index'],
  [42, 20, 50],
  [87, 45, 52],
  [15, 20, 48],
  [63, 80, 95],
  [91, 35, 5],
  [28, 60, 51],
  [55, 45, 49],
  [74, 95, 50],
  [36, 10, 53],
  [68, 80, 47],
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

const format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFDDEBF7' } },
};

// Above average
const above = sheet.conditionalFormats.add('A2:A20');
above.type = 'aboveAverage';
above.aboveAverage = true;
above.equalAverage = false;
above.format = format;

// Below or equal to average
const below = sheet.conditionalFormats.add('B2:B20');
below.type = 'aboveAverage';
below.aboveAverage = false;
below.equalAverage = true;
below.format = format;

// More than one standard deviation above the average
const deviation = sheet.conditionalFormats.add('C2:C20');
deviation.type = 'aboveAverage';
deviation.aboveAverage = true;
deviation.stdDev = 1;
deviation.format = format;

// Save the workbook.
await workbook.save('AboveAndBelowAverage.xlsx');
{% endhighlight %}
{% endtabs %}

## See Also

* [Conditional Formatting](/document-processing/excel/excel-library/javascript/conditional-formatting)
