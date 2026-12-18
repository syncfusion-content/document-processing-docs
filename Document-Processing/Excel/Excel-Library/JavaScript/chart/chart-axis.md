---
title: Chart Axis in JavaScript Excel Library | Syncfusion
description: Chart axis settings describe how the Syncfusion JavaScript Excel Library configures the category and value axes in Excel charts.
platform: document-processing
control: Excel
documentation: ug
---

# Chart Axis in JavaScript Excel Library

Chart axes define the scale and categories that frame the plotted data. Using the library, you can **set axis titles, scale limits, number formats, gridlines, tick marks, and visibility**.

Use the `primaryCategoryAxis` and `primaryValueAxis` objects to configure these options.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType, ChartFillType, DataLabelPosition, TickMarkType, LegendPosition } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:C5
const rows = [
  ['Region', '2025', '2026'],
  ['North', 120, 150],
  ['South', 90, 110],
  ['East', 60, 95],
  ['West', 75, 80],
];
rows.forEach((row, r) => {
  row.forEach((value, c) => {
    const cell = sheet.cell(r + 1, c + 1);
    if (typeof value === 'number') {
      cell.number = value;
    } else {
      cell.value = value;
    }
  });
});

const chart = sheet.addChart(ChartType.ColumnClustered, 2, 5, 400, 250, 'A1:C5');

const valueAxis = chart.primaryValueAxis;
valueAxis.title = 'Sales';
valueAxis.minimumValue = 0;
valueAxis.maximumValue = 200;
valueAxis.numberFormat = '#,##0';
valueAxis.hasMajorGridLines = true;
valueAxis.hasMinorGridLines = false;
valueAxis.majorTickMark = TickMarkType.Outside;
valueAxis.minorTickMark = TickMarkType.None;

const categoryAxis = chart.primaryCategoryAxis;
categoryAxis.title = 'Region';
categoryAxis.titleArea.italic = true;
categoryAxis.line.color = '7F7F7F';

// Hide an axis

// Save the workbook.
await workbook.save('ChartAxes.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType, ChartFillType, DataLabelPosition, TickMarkType, LegendPosition } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:C5
const rows = [
  ['Region', '2025', '2026'],
  ['North', 120, 150],
  ['South', 90, 110],
  ['East', 60, 95],
  ['West', 75, 80],
];
rows.forEach((row, r) => {
  row.forEach((value, c) => {
    const cell = sheet.cell(r + 1, c + 1);
    if (typeof value === 'number') {
      cell.number = value;
    } else {
      cell.value = value;
    }
  });
});

const chart = sheet.addChart(ChartType.ColumnClustered, 2, 5, 400, 250, 'A1:C5');

const valueAxis = chart.primaryValueAxis;
valueAxis.title = 'Sales';
valueAxis.minimumValue = 0;
valueAxis.maximumValue = 200;
valueAxis.numberFormat = '#,##0';
valueAxis.hasMajorGridLines = true;
valueAxis.hasMinorGridLines = false;
valueAxis.majorTickMark = TickMarkType.Outside;
valueAxis.minorTickMark = TickMarkType.None;

const categoryAxis = chart.primaryCategoryAxis;
categoryAxis.title = 'Region';
categoryAxis.titleArea.italic = true;
categoryAxis.line.color = '7F7F7F';

// Hide an axis

// Save the workbook.
await workbook.save('ChartAxes.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Chart Axis output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/chart-axis.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

The `TickMarkType` object has `None`, `Inside`, `Outside`, and `Cross`.

## See Also

* [Charts](/document-processing/excel/excel-library/javascript/charts)
