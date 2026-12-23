---
layout: post
title: Working with Tables in JavaScript PowerPoint | Syncfusion
description: Learn how to create, edit, and remove tables in a PowerPoint slide using the Syncfusion JavaScript PowerPoint Library.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: javascript, powerpoint
---

# Working with Tables in JavaScript PowerPoint

A table in PowerPoint presentation is used to arrange document content in rows and columns. Table instance represents a table in PowerPoint presentation. A table must contain at least one row.

## Create a table by adding rows

The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) supports creating and editing tables in PowerPoint slides by adding rows. Refer to the following code example.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

// Create a PowerPoint presentation.
let pptxDoc = Presentation.create();
// Add slide to the presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Add a table to the slide. Bounds are in points.
let table = slide.shapes.addTable({
    rows: 2,
    columns: 2,
    bounds: { x: 100, y: 120, width: 300, height: 200 }
});
// Iterate row-wise cells and add text to each.
for (let rowIndex = 0; rowIndex < table.rows.count; rowIndex++) {
    let row = table.rows[rowIndex];
    for (let colIndex = 0; colIndex < row.cells.length; colIndex++) {
        row.cells[colIndex].textBody.addParagraph('(' + rowIndex + ' , ' + colIndex + ')');
    }
}
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a PowerPoint presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Add slide to the presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Add a table to the slide. Bounds are in points.
var table = slide.shapes.addTable({
    rows: 2,
    columns: 2,
    bounds: { x: 100, y: 120, width: 300, height: 200 }
});
// Iterate row-wise cells and add text to each.
for (var rowIndex = 0; rowIndex < table.rows.count; rowIndex++) {
    var row = table.rows[rowIndex];
    for (var colIndex = 0; colIndex < row.cells.length; colIndex++) {
        row.cells[colIndex].textBody.addParagraph('(' + rowIndex + ' , ' + colIndex + ')');
    }
}
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

## Create a table by adding columns

The following code example demonstrates how to create a simple table in a PowerPoint slide by adding columns.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType } from '@syncfusion/ej2-pptx';

// Create a PowerPoint presentation.
let pptxDoc = Presentation.create();
// Add slide to the presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Add a table to the slide. Bounds are in points.
let table = slide.shapes.addTable({
    rows: 2,
    columns: 2,
    bounds: { x: 100, y: 120, width: 300, height: 200 }
});
// Iterate column-wise cells and add text to each.
for (let colIndex = 0; colIndex < table.columns.count; colIndex++) {
    let column = table.columns[colIndex];
    for (let rowIndex = 0; rowIndex < column.cells.length; rowIndex++) {
        column.cells[rowIndex].textBody.addParagraph('(' + rowIndex + ' , ' + colIndex + ')');
    }
}
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a PowerPoint presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Add slide to the presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Add a table to the slide. Bounds are in points.
var table = slide.shapes.addTable({
    rows: 2,
    columns: 2,
    bounds: { x: 100, y: 120, width: 300, height: 200 }
});
// Iterate column-wise cells and add text to each.
for (var colIndex = 0; colIndex < table.columns.count; colIndex++) {
    var column = table.columns[colIndex];
    for (var rowIndex = 0; rowIndex < column.cells.length; rowIndex++) {
        column.cells[rowIndex].textBody.addParagraph('(' + rowIndex + ' , ' + colIndex + ')');
    }
}
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

## Append a new row at the end of table

You can append new rows at the end of an existing PowerPoint table. Refer to the following code sample.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, Table } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file that contains a table.
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Get a table in the slide.
let table = pptxDoc.slides[0].shapes[0] as Table;
// Add or append a new row at the end of the table.
let row = table.rows.add();
// Iterate the cells of the new row and add text to each.
for (let colIndex = 0; colIndex < row.cells.length; colIndex++) {
    row.cells[colIndex].textBody.addParagraph(table.rows.indexOf(row).toString());
}
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array or Base64 string of an existing .pptx file that contains a table.
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Get a table in the slide.
var table = pptxDoc.slides[0].shapes[0];
// Add or append a new row at the end of the table.
var row = table.rows.add();
// Iterate the cells of the new row and add text to each.
for (var colIndex = 0; colIndex < row.cells.length; colIndex++) {
    row.cells[colIndex].textBody.addParagraph(table.rows.indexOf(row).toString());
}
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

## Insert a row in table

You can insert a row at the specified index position of a table. Refer to the following code example.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, Table } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file that contains a table.
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Get a table in the slide.
let table = pptxDoc.slides[0].shapes[0] as Table;
// Insert a row at the specified index. Here, the existing first row at index 0 is copied and inserted at row index 1.
table.rows.insert(1, table.rows[0]);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array or Base64 string of an existing .pptx file that contains a table.
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Get a table in the slide.
var table = pptxDoc.slides[0].shapes[0];
// Insert a row at the specified index. Here, the existing first row at index 0 is copied and inserted at row index 1.
table.rows.insert(1, table.rows[0]);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

## Insert a column in table

You can insert a column at the specified index position of a table. Refer to the following code example.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, Table } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file that contains a table.
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Get a table in the slide.
let table = pptxDoc.slides[0].shapes[0] as Table;
// Insert a column at the specified index. Here, the existing first column at index 0 is copied and inserted at column index 1.
table.columns.insert(1, table.columns[0]);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array or Base64 string of an existing .pptx file that contains a table.
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Get a table in the slide.
var table = pptxDoc.slides[0].shapes[0];
// Insert a column at the specified index. Here, the existing first column at index 0 is copied and inserted at column index 1.
table.columns.insert(1, table.columns[0]);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

## Removing the table

You can remove a table from a slide by passing its instance to `slide.shapes.remove`. The following code example demonstrates how to remove a table from a slide.

{% tabs %}
{% highlight js tabtitle="index.js" %}

import { Presentation, Table } from '@syncfusion/ej2-pptx';

// data is a Uint8Array or Base64 string of an existing .pptx file that contains a table.
// Loads or opens a PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Gets the slide from the presentation.
let slide = pptxDoc.slides[0];
// Gets the table from the slide.
let table = slide.shapes[0] as Table;
// Removes the table from the slide.
slide.shapes.remove(table);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array or Base64 string of an existing .pptx file that contains a table.
// Loads or opens a PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Gets the slide from the presentation.
var slide = pptxDoc.slides[0];
// Gets the table from the slide.
var table = slide.shapes[0];
// Removes the table from the slide.
slide.shapes.remove(table);
// Saves the Presentation to the file system.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}
