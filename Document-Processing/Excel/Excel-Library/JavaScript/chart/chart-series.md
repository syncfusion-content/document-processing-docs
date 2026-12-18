---
title: Chart Series in JavaScript Excel Library | Syncfusion
description: Chart series describe how the Syncfusion JavaScript Excel Library adds, removes, and configures the series of Excel charts.
platform: document-processing
control: Excel
documentation: ug
---

# Chart Series in JavaScript Excel Library

A chart series is a set of related data points, usually one row or column of the source range. Using the library, you can **add series, remove series, and switch whether series are read from rows or columns**.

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
chart.chartTitle = 'Sales by region';

// Read series from rows instead of columns
chart.isSeriesInRows = true;

// Add a series, then remove it by reference or by zero-based index
const extra = chart.addSeries('Target');
extra.values = 'Sheet1!$C$2:$C$5';
chart.removeSeries(extra);

// Save the workbook.
await workbook.save('ManageSeries.xlsx');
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
chart.chartTitle = 'Sales by region';

// Read series from rows instead of columns
chart.isSeriesInRows = true;

// Add a series, then remove it by reference or by zero-based index
const extra = chart.addSeries('Target');
extra.values = 'Sheet1!$C$2:$C$5';
chart.removeSeries(extra);

// Save the workbook.
await workbook.save('ManageSeries.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Chart Series output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/chart-series.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## See Also

* [Charts](/document-processing/excel/excel-library/javascript/charts)
