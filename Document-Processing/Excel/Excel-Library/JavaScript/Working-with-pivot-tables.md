---
title: Pivot Tables in JavaScript Excel Library | Syncfusion
description: Create pivot tables, place fields on axes, add data fields, and set layout and style with the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Pivot Tables in JavaScript Excel Library

A pivot table summarizes a block of source data by the fields you place on its row, column, and filter axes. Create a pivot cache over the source range, add a pivot table to a worksheet, and choose the fields and the values to aggregate.

N> The library writes the pivot definition but does not paint the report body. The cache is set to refresh when the file opens, so Excel rebuilds the report on load.

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Create a Pivot Table

The first row of the source range holds the field headings, and every following row is a record. Create the cache with `workbook.pivotCaches.add(range)`, then add the table with `sheet.pivotTables.add(cache, { name, location })`. Place fields with `rowFields`, `columnFields`, and `filterFields`, and aggregate a field with `dataFields.add`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Source data in A1:D7
const rows = [
  ['Region', 'Product', 'Quarter', 'Amount'],
  ['North', 'Laptop', 'Q1', 1200],
  ['North', 'Phone', 'Q2', 800],
  ['South', 'Laptop', 'Q1', 950],
  ['South', 'Phone', 'Q2', 700],
  ['East', 'Laptop', 'Q2', 1100],
  ['West', 'Phone', 'Q1', 640],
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

const cache = workbook.pivotCaches.add(sheet.range('A1:D7'));
const table = sheet.pivotTables.add(cache, { name: 'SalesPivot', location: 'F3' });

table.rowFields.add('Region');
table.columnFields.add('Quarter');
table.dataFields.add(table.fields.get('Amount'), {
  name: 'Total Amount',
  function: 'sum',
  numberFormat: '#,##0',
});

// Save the workbook.
await workbook.save('PivotTable.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Source data in A1:D7
const rows = [
  ['Region', 'Product', 'Quarter', 'Amount'],
  ['North', 'Laptop', 'Q1', 1200],
  ['North', 'Phone', 'Q2', 800],
  ['South', 'Laptop', 'Q1', 950],
  ['South', 'Phone', 'Q2', 700],
  ['East', 'Laptop', 'Q2', 1100],
  ['West', 'Phone', 'Q1', 640],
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

const cache = workbook.pivotCaches.add(sheet.range('A1:D7'));
const table = sheet.pivotTables.add(cache, { name: 'SalesPivot', location: 'F3' });

table.rowFields.add('Region');
table.columnFields.add('Quarter');
table.dataFields.add(table.fields.get('Amount'), {
  name: 'Total Amount',
  function: 'sum',
  numberFormat: '#,##0',
});

// Save the workbook.
await workbook.save('PivotTable.xlsx');
{% endhighlight %}
{% endtabs %}

## Fields and Axes

`table.fields` holds one field per source column. Move a field by assigning its `axis` (`'row'`, `'column'`, `'filter'`, or `'none'`) or by calling `add` on `rowFields`, `columnFields`, or `filterFields`. Report filters are placed above the table body, so leave enough rows above `location`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
const product = table.fields.get('Product');
product.axis = 'filter';

const region = table.fields.get('Region');
region.caption = 'Sales Region';
region.sortOrder = 'ascending';
region.subtotals = []; // no subtotals
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
const product = table.fields.get('Product');
product.axis = 'filter';

const region = table.fields.get('Region');
region.caption = 'Sales Region';
region.sortOrder = 'ascending';
region.subtotals = []; // no subtotals
{% endhighlight %}
{% endtabs %}

## Report Filters

A report filter (page field) lets the reader filter the whole pivot table by one field. Report filters are shown above the table, one per row. Add a field to `filterFields`, and leave enough rows above `location`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
table.rowFields.add('Region');
table.filterFields.add('Product');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
table.rowFields.add('Region');
table.filterFields.add('Product');
{% endhighlight %}
{% endtabs %}

## Sort and Subtotals

Set `sortOrder` on a field to `'manual'` (the default), `'ascending'`, or `'descending'`. Set `subtotals` on a row or column field to a list of subtotals. Each subtotal is `'automatic'` or one of the data field functions. An empty list shows no subtotals. Set `showItemsWithoutData` to `true` to list items that have no data.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
const region = table.fields.get('Region');
region.sortOrder = 'descending';
region.subtotals = ['sum', 'average'];
region.showItemsWithoutData = true;
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
const region = table.fields.get('Region');
region.sortOrder = 'descending';
region.subtotals = ['sum', 'average'];
region.showItemsWithoutData = true;
{% endhighlight %}
{% endtabs %}

## Data Fields

`dataFields.add(field, options)` aggregates a field. The `function` option is one of the supported summary functions, such as `'sum'`, `'count'`, or `'average'`. If `name` is omitted, a caption such as `Sum of Amount` is used. Captions must be unique and must not equal a source field name.

The `function` option accepts `sum`, `count`, `average`, `max`, `min`, `product`, `countNumbers`, `standardDeviation`, `populationStandardDeviation`, `variance`, and `populationVariance`.

## Layout, Style, and Options

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
table.layout = 'tabular'; // 'compact' (default), 'outline', or 'tabular'
table.pivotStyle = 'PivotStyleMedium9';

table.options.rowGrand = false;
table.options.columnGrand = true;
table.options.showRowStripes = true;
table.options.emptyCellCaption = '-';
table.options.grandTotalCaption = 'Overall';
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
table.layout = 'tabular'; // 'compact' (default), 'outline', or 'tabular'
table.pivotStyle = 'PivotStyleMedium9';

table.options.rowGrand = false;
table.options.columnGrand = true;
table.options.showRowStripes = true;
table.options.emptyCellCaption = '-';
table.options.grandTotalCaption = 'Overall';
{% endhighlight %}
{% endtabs %}

## Edit and Remove

Pivot tables read from an existing file are listed in `sheet.pivotTables` and can be edited the same way. A table the library cannot describe completely is kept in the file unchanged and is not listed. Use `get(indexOrName)`, `has(name)`, `list()`, `remove(table)`, `removeAt(index)`, and `clear()` to manage tables.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = await Workbook.open('./PivotTable.xlsx');
const sheet = workbook.sheet(0);

if (sheet.pivotTables.has('SalesPivot')) {
  const table = sheet.pivotTables.get('SalesPivot');
  table.pivotStyle = 'PivotStyleLight16';
}

// Save the workbook.
await workbook.save('PivotTableEdited.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = await Workbook.open('./PivotTable.xlsx');
const sheet = workbook.sheet(0);

if (sheet.pivotTables.has('SalesPivot')) {
  const table = sheet.pivotTables.get('SalesPivot');
  table.pivotStyle = 'PivotStyleLight16';
}

// Save the workbook.
await workbook.save('PivotTableEdited.xlsx');
{% endhighlight %}
{% endtabs %}

N> A pivot table that the library cannot describe completely, such as one over an external or OLAP source or one with grouped fields, is kept in the file unchanged and is not listed in `pivotTables`.

## See Also

* [Tables](working-with-tables)
* [Charts](working-with-charts)
* [Data Sorting and Filtering](working-with-sort-and-filter)
