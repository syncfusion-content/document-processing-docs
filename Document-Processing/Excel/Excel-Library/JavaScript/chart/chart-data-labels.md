---
title: Chart Data Labels in JavaScript Excel Library | Syncfusion
description: Chart data labels describe how the Syncfusion JavaScript Excel Library adds and formats data labels in Excel charts.
platform: document-processing
control: Excel
documentation: ug
---

# Chart Data Labels in JavaScript Excel Library

Data labels show the value, category name, series name, or percentage next to each data point. Using the library, you can **show data labels, choose what they display, and set their position**.

Set the label options on the series and choose the position with `DataLabelPosition`.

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

const labels = chart.series[0].dataLabels;
labels.isValue = true;
labels.isCategoryName = false;
labels.isSeriesName = false;
labels.isPercentage = false;
labels.position = DataLabelPosition.OutsideEnd;
labels.textArea.size = 10;
labels.textArea.bold = true;

// Save the workbook.
await workbook.save('DataLabels.xlsx');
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

const labels = chart.series[0].dataLabels;
labels.isValue = true;
labels.isCategoryName = false;
labels.isSeriesName = false;
labels.isPercentage = false;
labels.position = DataLabelPosition.OutsideEnd;
labels.textArea.size = 10;
labels.textArea.bold = true;

// Save the workbook.
await workbook.save('DataLabels.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Chart Data Labels output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/chart-data-labels.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

The `DataLabelPosition` object has `Center`, `InsideBase`, `InsideEnd`, `OutsideEnd`, `BestFit`, `Left`, `Right`, `Top`, and `Bottom`. Not every position applies to every chart type.

## See Also

* [Charts](/document-processing/excel/excel-library/javascript/charts)
