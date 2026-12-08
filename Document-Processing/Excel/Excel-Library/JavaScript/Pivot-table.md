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

## Create a pivot table

The first row of the source range holds the field headings, and every following row is a record. Create the cache with `workbook.pivotCaches.add(range)`, then add the table with `sheet.pivotTables.add(cache, { name, location })`. Place fields with `rowFields`, `columnFields`, and `filterFields`, and aggregate a field with `dataFields.add`.

{% tabs %}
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

## Fields and axes

`table.fields` holds one field per source column. Move a field by assigning its `axis` (`'row'`, `'column'`, `'filter'`, or `'none'`) or by calling `add` on `rowFields`, `columnFields`, or `filterFields`. Report filters are placed above the table body, so leave enough rows above `location`.

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
const product = table.fields.get('Product');
product.axis = 'filter';

const region = table.fields.get('Region');
region.caption = 'Sales Region';
region.sortOrder = 'ascending';
region.subtotals = []; // no subtotals
{% endhighlight %}
{% endtabs %}

## Data fields

`dataFields.add(field, options)` aggregates a field. The `function` option is one of the supported summary functions, such as `'sum'`, `'count'`, or `'average'`. If `name` is omitted, a caption such as `Sum of Amount` is used. Captions must be unique and must not equal a source field name.

## Layout, style, and options

{% tabs %}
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

## Edit and remove pivot tables

Pivot tables read from an existing file are listed in `sheet.pivotTables` and can be edited the same way. A table the library cannot describe completely is kept in the file unchanged and is not listed. Use `get(indexOrName)`, `has(name)`, `list()`, `remove(table)`, `removeAt(index)`, and `clear()` to manage tables.

{% tabs %}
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
