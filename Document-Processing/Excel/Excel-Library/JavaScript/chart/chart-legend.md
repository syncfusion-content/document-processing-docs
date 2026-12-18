---
title: Chart Legend in JavaScript Excel Library | Syncfusion
description: Chart legend settings describe how the Syncfusion JavaScript Excel Library shows, positions, and formats legends in Excel charts.
platform: document-processing
control: Excel
documentation: ug
---

# Chart Legend in JavaScript Excel Library

A legend identifies the data series or categories plotted in a chart. Using the library, you can **show or hide the legend, change its position, and show a data table under the plot**.

Use `LegendPosition` to move the legend.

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

// Legend
chart.hasLegend = true;
chart.legend.position = LegendPosition.Right;
chart.legend.textArea.size = 10;

// Data table under the plot
chart.hasDataTable = true;

// Save the workbook.
await workbook.save('ChartLegend.xlsx');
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

// Legend
chart.hasLegend = true;
chart.legend.position = LegendPosition.Right;
chart.legend.textArea.size = 10;

// Data table under the plot
chart.hasDataTable = true;

// Save the workbook.
await workbook.save('ChartLegend.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Chart Legend output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/chart-legend.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## See Also

* [Charts](/document-processing/excel/excel-library/javascript/charts)
