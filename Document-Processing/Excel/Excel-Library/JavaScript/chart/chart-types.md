---
title: Chart Types in JavaScript Excel Library | Syncfusion
description: Chart types describe how the Syncfusion JavaScript Excel Library creates column, bar, line, pie, area, scatter, bubble, 3-D, stock, and other charts in Excel documents.
platform: document-processing
control: Excel
documentation: ug
---

# Chart Types in JavaScript Excel Library

Excel provides many chart types to present data in different ways. Using the library, you can **create charts of each supported type**, such as column, bar, line, pie, area, scatter, stock, and combination charts.

## Column Chart

A column chart compares values across categories as vertical bars. Clustering related series side by side makes it easy to contrast groups in the same chart.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Month';
sheet.cell('B1').value = 'Sales';
sheet.cell('A2').value = 'Jan';
sheet.cell('B2').number = 120;
sheet.cell('A3').value = 'Feb';
sheet.cell('B3').number = 150;

const chart = sheet.addChart(
  ChartType.ColumnClustered,
  2,
  4,
  400,
  250,
  'A1:B3',
);

chart.chartTitle = 'Monthly sales';
// Optional: chart.hasTitle = false to hide the title while keeping text
// chart.chartTitleArea controls title formatting (font, fill, alignment)

// Save the workbook.
await workbook.save('ColumnChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').value = 'Month';
sheet.cell('B1').value = 'Sales';
sheet.cell('A2').value = 'Jan';
sheet.cell('B2').number = 120;
sheet.cell('A3').value = 'Feb';
sheet.cell('B3').number = 150;

const chart = sheet.addChart(
  ChartType.ColumnClustered,
  2,
  4,
  400,
  250,
  'A1:B3',
);

chart.chartTitle = 'Monthly sales';

// Save the workbook.
await workbook.save('ColumnChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Column Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/column-chart.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

N> The chart title property is `chart.chartTitle` (not `title`). Series and axes use their own `title` properties separately.

## Bar Chart

A bar chart compares values across categories as horizontal bars. Use `ChartType.BarClustered`, `ChartType.BarStacked`, or `ChartType.BarPercentStacked`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.BarClustered, 2, 5, 400, 250, 'A1:C5');
chart.chartTitle = 'Sales by region';

// Save the workbook.
await workbook.save('BarChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.BarClustered, 2, 5, 400, 250, 'A1:C5');
chart.chartTitle = 'Sales by region';

// Save the workbook.
await workbook.save('BarChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Bar Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/bar-chart.png)

## Line Chart

A line chart shows how values change across ordered categories, such as months. Use `ChartType.Line` for lines, or `ChartType.LineMarkers` to add markers to each point.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.LineMarkers, 2, 5, 400, 250, 'A1:C5');
chart.chartTitle = 'Sales trend';

// Save the workbook.
await workbook.save('LineChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.LineMarkers, 2, 5, 400, 250, 'A1:C5');
chart.chartTitle = 'Sales trend';

// Save the workbook.
await workbook.save('LineChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Line Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/line-chart.png)

## Pie Chart

Pie charts show how each category contributes to a total. They use one data series. Set `explodePercent` on the series, or use `ChartType.PieExploded`, to pull the slices apart.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

// Pie chart of the 2026 column
const pie = sheet.addChart(ChartType.Pie, 2, 5, 360, 240, '');
const pieSeries = pie.addSeries('2026');
pieSeries.categoryLabels = 'Sheet1!$A$2:$A$5';
pieSeries.values = 'Sheet1!$C$2:$C$5';
pieSeries.explodePercent = 10;
pie.chartTitle = '2026 sales share';

// Save the workbook.
await workbook.save('PieChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

// Pie chart of the 2026 column
const pie = sheet.addChart(ChartType.Pie, 2, 5, 360, 240, '');
const pieSeries = pie.addSeries('2026');
pieSeries.categoryLabels = 'Sheet1!$A$2:$A$5';
pieSeries.values = 'Sheet1!$C$2:$C$5';
pieSeries.explodePercent = 10;
pie.chartTitle = '2026 sales share';

// Save the workbook.
await workbook.save('PieChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Pie Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/pie-chart.png)

## Doughnut Chart

Doughnut charts show how each category contributes to a total as a ring. They use one data series. Use `ChartType.DoughnutExploded` to pull the slices apart.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

// Doughnut chart of the same data
const doughnut = sheet.addChart(ChartType.Doughnut, 2, 5, 360, 240, '');
const doughnutSeries = doughnut.addSeries('2026');
doughnutSeries.categoryLabels = 'Sheet1!$A$2:$A$5';
doughnutSeries.values = 'Sheet1!$C$2:$C$5';
doughnut.chartTitle = '2026 sales share';

// Save the workbook.
await workbook.save('DoughnutChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

// Doughnut chart of the same data
const doughnut = sheet.addChart(ChartType.Doughnut, 2, 5, 360, 240, '');
const doughnutSeries = doughnut.addSeries('2026');
doughnutSeries.categoryLabels = 'Sheet1!$A$2:$A$5';
doughnutSeries.values = 'Sheet1!$C$2:$C$5';
doughnut.chartTitle = '2026 sales share';

// Save the workbook.
await workbook.save('DoughnutChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Doughnut Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/doughnut-chart.png)

## Area Chart

An area chart emphasizes the magnitude of change over time by filling the area under each line. Use `ChartType.Area`, `ChartType.AreaStacked`, or `ChartType.AreaPercentStacked`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.AreaStacked, 2, 5, 400, 250, 'A1:C5');
chart.chartTitle = 'Cumulative sales';

// Save the workbook.
await workbook.save('AreaChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.AreaStacked, 2, 5, 400, 250, 'A1:C5');
chart.chartTitle = 'Cumulative sales';

// Save the workbook.
await workbook.save('AreaChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Area Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/area-chart.png)

## Scatter Chart

A scatter chart plots pairs of numbers to show the relationship between two variables. Choose the look with the chart type, for example `ChartType.ScatterMarkers`, `ChartType.ScatterLine`, `ChartType.ScatterLineMarkers`, `ChartType.ScatterSmooth`, or `ChartType.ScatterSmoothMarkers`. You can also set the `scatterStyle` property to `none`, `line`, `lineMarker`, `marker`, `smooth`, or `smoothMarker`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

// X values from column B (2025), Y values from column C (2026)
const chart = sheet.addChart(ChartType.ScatterMarkers, 2, 5, 400, 250, '');
const series = chart.addSeries('2026 versus 2025');
series.categoryLabels = 'Sheet1!$B$2:$B$5';
series.values = 'Sheet1!$C$2:$C$5';
chart.primaryCategoryAxis.title = '2025';
chart.primaryValueAxis.title = '2026';

// Connect the points with smooth lines and keep the markers
chart.scatterStyle = 'smoothMarker';

// Save the workbook.
await workbook.save('ScatterChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

// X values from column B (2025), Y values from column C (2026)
const chart = sheet.addChart(ChartType.ScatterMarkers, 2, 5, 400, 250, '');
const series = chart.addSeries('2026 versus 2025');
series.categoryLabels = 'Sheet1!$B$2:$B$5';
series.values = 'Sheet1!$C$2:$C$5';
chart.primaryCategoryAxis.title = '2025';
chart.primaryValueAxis.title = '2026';

// Connect the points with smooth lines and keep the markers
chart.scatterStyle = 'smoothMarker';

// Save the workbook.
await workbook.save('ScatterChart.xlsx');
{% endhighlight %}
{% endtabs %}

## Bubble Chart

A bubble chart adds a third value to a scatter chart by sizing each marker. Set `bubbleSizes` on the series to the range that holds the sizes. Use `ChartType.Bubble3D` for a three-dimensional look.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.Bubble, 2, 5, 400, 250, '');
const series = chart.addSeries('Sales');
series.categoryLabels = 'Sheet1!$B$2:$B$5';
series.values = 'Sheet1!$C$2:$C$5';
series.bubbleSizes = 'Sheet1!$B$2:$B$5';
chart.chartTitle = 'Sales bubbles';

// Save the workbook.
await workbook.save('BubbleChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.Bubble, 2, 5, 400, 250, '');
const series = chart.addSeries('Sales');
series.categoryLabels = 'Sheet1!$B$2:$B$5';
series.values = 'Sheet1!$C$2:$C$5';
series.bubbleSizes = 'Sheet1!$B$2:$B$5';
chart.chartTitle = 'Sales bubbles';

// Save the workbook.
await workbook.save('BubbleChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Bubble Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/bubble-chart.png)

## Stacked Charts

Column, bar, and area charts can be clustered, stacked, or percent stacked. Pick the matching chart type, or change the `grouping` property of an existing chart to `clustered`, `stacked`, `percentStacked`, or `standard`. Area charts accept `standard`, `stacked`, and `percentStacked`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

// Stack the series instead of clustering them
chart.grouping = 'stacked';

// Save the workbook.
await workbook.save('ChartGrouping.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

// Stack the series instead of clustering them
chart.grouping = 'stacked';

// Save the workbook.
await workbook.save('ChartGrouping.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Stacked Charts output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/stacked-charts.png)

## Three-Dimensional Charts

Three-dimensional chart types, such as `ChartType.ColumnClustered3D`, `ChartType.Pie3D`, and `ChartType.Area3D`, support the `view3D` property for rotation, perspective, and depth.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.ColumnClustered3D, 2, 5, 400, 250, 'A1:C5');
chart.chartTitle = '3-D sales';

chart.view3D = {
  rotationX: 20,
  rotationY: 30,
  perspective: 30,
  rightAngleAxis: false,
};

// Save the workbook.
await workbook.save('ThreeDimensionalCharts.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const chart = sheet.addChart(ChartType.ColumnClustered3D, 2, 5, 400, 250, 'A1:C5');
chart.chartTitle = '3-D sales';

chart.view3D = {
  rotationX: 20,
  rotationY: 30,
  perspective: 30,
  rightAngleAxis: false,
};

// Save the workbook.
await workbook.save('ThreeDimensionalCharts.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Three-Dimensional Charts output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/three-dimensional-charts.png)

## Funnel Chart

Funnel charts show how values decrease across stages, such as a sales pipeline. Use `ChartType.Funnel`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const funnel = sheet.addChart(
  ChartType.Funnel,
  2,
  5,
  400,
  250,
  'Sheet1!$A$2:$A$5',
  'Sheet1!$C$2:$C$5',
);
funnel.chartTitle = '2026 sales funnel';

// Save the workbook.
await workbook.save('FunnelChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const funnel = sheet.addChart(
  ChartType.Funnel,
  2,
  5,
  400,
  250,
  'Sheet1!$A$2:$A$5',
  'Sheet1!$C$2:$C$5',
);
funnel.chartTitle = '2026 sales funnel';

// Save the workbook.
await workbook.save('FunnelChart.xlsx');
{% endhighlight %}
{% endtabs %}

N> Funnel, waterfall, Pareto, box and whisker, sunburst, and treemap charts are extended chart types (`ChartType.Funnel`, `ChartType.Waterfall`, `ChartType.Pareto`, `ChartType.BoxAndWhisker`, `ChartType.Sunburst`, and `ChartType.TreeMap`). For these types, pass the category labels and the values to `addChart` as two formulas. Do not pass a single data range, and do not change a chart between a standard type and an extended type. Create a new chart instead.

## Waterfall Chart

Waterfall charts show how positive and negative values add up to a running total. Use `ChartType.Waterfall` and pass the category labels and the values as two formulas, as for the funnel chart.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const waterfall = sheet.addChart(
  ChartType.Waterfall,
  2,
  5,
  400,
  250,
  'Sheet1!$A$2:$A$5',
  'Sheet1!$C$2:$C$5',
);
waterfall.chartTitle = '2026 sales waterfall';

// Save the workbook.
await workbook.save('WaterfallChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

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

const waterfall = sheet.addChart(
  ChartType.Waterfall,
  2,
  5,
  400,
  250,
  'Sheet1!$A$2:$A$5',
  'Sheet1!$C$2:$C$5',
);
waterfall.chartTitle = '2026 sales waterfall';

// Save the workbook.
await workbook.save('WaterfallChart.xlsx');
{% endhighlight %}
{% endtabs %}

## Radar Chart

Radar charts compare several values against a shared set of categories.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:C5
const rows = [
  ['Skill', 'Team A', 'Team B'],
  ['Speed', 80, 65],
  ['Quality', 70, 85],
  ['Cost', 60, 75],
  ['Support', 90, 70],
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

const radar = sheet.addChart(ChartType.RadarMarkers, 7, 1, 360, 240, 'A1:C5');
radar.chartTitle = 'Team comparison';

// Save the workbook.
await workbook.save('RadarChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:C5
const rows = [
  ['Skill', 'Team A', 'Team B'],
  ['Speed', 80, 65],
  ['Quality', 70, 85],
  ['Cost', 60, 75],
  ['Support', 90, 70],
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

const radar = sheet.addChart(ChartType.RadarMarkers, 7, 1, 360, 240, 'A1:C5');
radar.chartTitle = 'Team comparison';

// Save the workbook.
await workbook.save('RadarChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Radar Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/radar-chart.png)

## Stock Chart

Stock charts plot price data, so arrange the columns in the order the type expects (for example date, open, high, low, and close for `StockOpenHighLowClose`). The stock types are `StockHighLowClose`, `StockOpenHighLowClose`, `StockVolumeHighLowClose`, and `StockVolumeOpenHighLowClose`.

## Surface Chart

Surface charts plot a three-dimensional surface over two sets of categories. The surface types are `Surface3D`, `SurfaceNoColor3D`, `SurfaceContour`, and `SurfaceNoColorContour`.

## Combination Chart

Combination charts draw the first series as columns and the next as a line, optionally on a secondary axis. Use `ChartType.ColumnClusteredLine` or `ChartType.ColumnClusteredLineSecondaryAxis`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:C5
const rows = [
  ['Skill', 'Team A', 'Team B'],
  ['Speed', 80, 65],
  ['Quality', 70, 85],
  ['Cost', 60, 75],
  ['Support', 90, 70],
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

const combo = sheet.addChart(ChartType.ColumnClusteredLineSecondaryAxis, 7, 1, 360, 240, 'A1:C5');
combo.chartTitle = 'Columns with a line on the secondary axis';

// Save the workbook.
await workbook.save('CombinationChart.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, ChartType } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:C5
const rows = [
  ['Skill', 'Team A', 'Team B'],
  ['Speed', 80, 65],
  ['Quality', 70, 85],
  ['Cost', 60, 75],
  ['Support', 90, 70],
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

const combo = sheet.addChart(ChartType.ColumnClusteredLineSecondaryAxis, 7, 1, 360, 240, 'A1:C5');
combo.chartTitle = 'Columns with a line on the secondary axis';

// Save the workbook.
await workbook.save('CombinationChart.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Combination Chart output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/combination-chart.png)

N> Create a new chart when you need a different family of chart types. Do not change a chart between a standard type and an extended type.

## Supported Chart Types

The following chart types are supported in the JavaScript Excel Library. Pass one of the `ChartType` values as the first argument of `addChart`, for example `ChartType.ColumnClustered`.

* Column: `ColumnClustered`, `ColumnStacked`, `ColumnPercentStacked`
* Bar: `BarClustered`, `BarStacked`, `BarPercentStacked`
* Line: `Line`, `LineStacked`, `LinePercentStacked`, `LineMarkers`, `LineStackedMarkers`, `LinePercentStackedMarkers`
* Pie and doughnut: `Pie`, `PieExploded`, `PieOfPie`, `BarOfPie`, `Doughnut`, `DoughnutExploded`
* Scatter: `ScatterMarkers`, `ScatterLine`, `ScatterLineMarkers`, `ScatterSmooth`, `ScatterSmoothMarkers`
* Bubble: `Bubble`, `Bubble3D`
* Area: `Area`, `AreaStacked`, `AreaPercentStacked`
* 3-D column and bar: `Column3D`, `ColumnClustered3D`, `ColumnStacked3D`, `ColumnPercentStacked3D`, `BarClustered3D`, `BarStacked3D`, `BarPercentStacked3D`
* 3-D line, pie, and area: `Line3D`, `Pie3D`, `PieExploded3D`, `Area3D`, `AreaStacked3D`, `AreaPercentStacked3D`
* Surface and contour: `Surface3D`, `SurfaceNoColor3D`, `SurfaceContour`, `SurfaceNoColorContour`
* Radar: `Radar`, `RadarMarkers`, `RadarFilled`
* Stock: `StockHighLowClose`, `StockOpenHighLowClose`, `StockVolumeHighLowClose`, `StockVolumeOpenHighLowClose`
* Combination: `ColumnClusteredLine`, `ColumnClusteredLineSecondaryAxis`
* Extended: `BoxAndWhisker`, `Funnel`, `Pareto`, `Sunburst`, `TreeMap`, `Waterfall`, `Histogram`, `FilledMap`

N> The `ChartType` object also contains the aliases `Column`, `Bar`, `Scatter`, and `Bar3D`. They map to `ColumnClustered`, `BarClustered`, `ScatterMarkers`, and `BarClustered3D`. Prefer the specific values above.

## See Also

* [Charts](/document-processing/excel/excel-library/javascript/charts)
