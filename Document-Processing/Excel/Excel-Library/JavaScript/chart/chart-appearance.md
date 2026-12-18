---
title: Chart Appearance in JavaScript Excel Library | Syncfusion
description: Chart appearance describes how the Syncfusion JavaScript Excel Library formats the chart area, plot area, series, and text in Excel charts.
platform: document-processing
control: Excel
documentation: ug
---

# Chart Appearance in JavaScript Excel Library

Chart appearance refers to the visual styling of a chart, such as the fill, border, and text of its elements. Using the library, you can **format the chart area, plot area, series, and text**.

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

// Title text
chart.chartTitle = 'Sales by region';
chart.chartTitleArea.size = 16;
chart.chartTitleArea.bold = true;
chart.chartTitleArea.color = '1F3864';

// Chart area and plot area
chart.chartArea.fill.type = ChartFillType.Solid;
chart.chartArea.fill.foreColor = 'F2F2F2';
chart.chartArea.line.color = 'BFBFBF';
chart.chartArea.line.weightPt = 1;
chart.plotArea.fill.type = ChartFillType.None;

// First series
const format = chart.series[0].serieFormat;
format.fill.type = ChartFillType.Solid;
format.fill.foreColor = '4472C4';
format.fill.transparency = 10;
format.line.color = '2F5597';
format.line.weightPt = 1.5;

// Save the workbook.
await workbook.save('ChartFormatting.xlsx');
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

// Title text
chart.chartTitle = 'Sales by region';
chart.chartTitleArea.size = 16;
chart.chartTitleArea.bold = true;
chart.chartTitleArea.color = '1F3864';

// Chart area and plot area
chart.chartArea.fill.type = ChartFillType.Solid;
chart.chartArea.fill.foreColor = 'F2F2F2';
chart.chartArea.line.color = 'BFBFBF';
chart.chartArea.line.weightPt = 1;
chart.plotArea.fill.type = ChartFillType.None;

// First series
const format = chart.series[0].serieFormat;
format.fill.type = ChartFillType.Solid;
format.fill.foreColor = '4472C4';
format.fill.transparency = 10;
format.line.color = '2F5597';
format.line.weightPt = 1.5;

// Save the workbook.
await workbook.save('ChartFormatting.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Chart Appearance output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/chart-appearance.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

N> Colors are `RRGGBB` or `#RRGGBB` strings, line weights are in points, and fill transparency is a number from 0 (opaque) to 100.

## See Also

* [Charts](/document-processing/excel/excel-library/javascript/charts)
