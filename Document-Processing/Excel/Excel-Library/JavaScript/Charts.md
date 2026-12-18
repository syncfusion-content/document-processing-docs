---
title: Charts in JavaScript Excel Library | Syncfusion
description: Insert and configure Excel charts with ChartType, series, and layout options using the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Charts in JavaScript Excel Library

Charts turn worksheet data into visual comparisons that open in Excel. Place a chart on the sheet, point it at a data range, and set the chart type to match the story you want to show.

```ts
sheet.addChart(type, row, column, width, height, data, values?)
```

* `type` — a member of `ChartType`.
* `row` / `column` — 1-based top-left anchor.
* `width` / `height` — size in **points**.
* `data` — A1 range string, category formula string(s), or `ChartData`. Pass `''` for an empty chart and add series later with `Chart.addSeries`.
* `values` — optional values formula when `data` holds category labels.

## Customize Chart Elements

After a chart exists, you can refine series, axes, the legend, and data labels so the visual matches your report. Titles and layout options help readers understand each series at a glance.

* `addSeries(title?)` appends a series; set `categoryLabels` and `values` on the returned `ChartSeries`.
* Axis titles use `primaryCategoryAxis.title` / `primaryValueAxis.title` (not `chartTitle`).
* Toggle the legend with `hasLegend` and position it through `legend`.
* Remove a chart with `sheet.removeChart(chart)` or by zero-based index.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType, LegendPosition } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Q';
sheet.cell('B1').value = 'Rev';
sheet.cell('A2').value = 'Q1';
sheet.cell('B2').number = 10;
sheet.cell('A3').value = 'Q2';
sheet.cell('B3').number = 14;

const chart = sheet.addChart(ChartType.Line, 2, 4, 360, 220, '');
chart.chartTitle = 'Revenue';
chart.hasLegend = true;
chart.legend.position = LegendPosition.Bottom;

const series = chart.addSeries('Rev');
series.categoryLabels = 'Sheet1!$A$2:$A$3';
series.values = 'Sheet1!$B$2:$B$3';

chart.primaryCategoryAxis.title = 'Quarter';
chart.primaryValueAxis.title = 'Amount';

// Save the workbook.
await workbook.save('ConfigureSeriesLegendAndAxes.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType, LegendPosition } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Q';
sheet.cell('B1').value = 'Rev';
sheet.cell('A2').value = 'Q1';
sheet.cell('B2').number = 10;
sheet.cell('A3').value = 'Q2';
sheet.cell('B3').number = 14;

const chart = sheet.addChart(ChartType.Line, 2, 4, 360, 220, '');
chart.chartTitle = 'Revenue';
chart.hasLegend = true;
chart.legend.position = LegendPosition.Bottom;

const series = chart.addSeries('Rev');
series.categoryLabels = 'Sheet1!$A$2:$A$3';
series.values = 'Sheet1!$B$2:$B$3';

chart.primaryCategoryAxis.title = 'Quarter';
chart.primaryValueAxis.title = 'Amount';

// Save the workbook.
await workbook.save('ConfigureSeriesLegendAndAxes.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Customize Chart Elements output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/customize-chart-elements.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

N> Chart drawing parts are written when you save the workbook.

## Chart Position

Place the chart on the worksheet. The `row` and `column` properties are 1-based anchors, and `top` and `left` are distances in points from the top-left corner of the sheet.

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

// Move and resize the chart
chart.left = 320;
chart.top = 40;
chart.width = 480;
chart.height = 300;

// Save the workbook.
await workbook.save('ChartPosition.xlsx');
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

// Move and resize the chart
chart.left = 320;
chart.top = 40;
chart.width = 480;
chart.height = 300;

// Save the workbook.
await workbook.save('ChartPosition.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Chart Position output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/chart-position.png)

## Remove a Chart

Remove a chart from the worksheet by reference or by zero-based index.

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

// Remove a second chart by reference or by zero-based index
const second = sheet.addChart(ChartType.Line, 20, 5, 400, 250, 'A1:C5');
sheet.removeChart(second);

// Save the workbook.
await workbook.save('RemoveChart.xlsx');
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

// Remove a second chart by reference or by zero-based index
const second = sheet.addChart(ChartType.Line, 20, 5, 400, 250, 'A1:C5');
sheet.removeChart(second);

// Save the workbook.
await workbook.save('RemoveChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Remove a Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/remove-a-chart.png)

## See Also

* [Chart Types](/document-processing/excel/excel-library/javascript/chart/chart-types)
* [Chart Series](/document-processing/excel/excel-library/javascript/chart/chart-series)
* [Chart Axis](/document-processing/excel/excel-library/javascript/chart/chart-axis)
* [Chart Data Labels](/document-processing/excel/excel-library/javascript/chart/chart-data-labels)
* [Chart Legend](/document-processing/excel/excel-library/javascript/chart/chart-legend)
* [Chart Appearance](/document-processing/excel/excel-library/javascript/chart/chart-appearance)
* [Sparklines](/document-processing/excel/excel-library/javascript/chart/sparklines)
* [Tables](tables)
* [Pivot Tables](pivot-table)
* [Conditional Formatting](conditional-formatting)
