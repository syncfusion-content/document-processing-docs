---
layout: post
title: Tables in JavaScript PPTX Editor | Syncfusion
description: Learn how to insert a table into a slide and work with its cells, rows, and columns in the Syncfusion JavaScript PPTX Editor control.
control: Tables
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Tables in JavaScript PPTX Editor

The JavaScript PPTX Editor allows users to insert and edit tables in presentation slides. Tables organize data into rows and columns, making it easier to compare values and present information clearly.

This section explains how to insert tables programmatically or through the editor ribbon, and how to add and edit text within table cells.

N> Inject the `Editor` module to insert a table and edit table contents.

## Insert Table

Insert a table from the **Insert** tab or from code. Use the `insertTable` method with the number of rows and columns. The editor places the table on the current slide.

{% tabs %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">
<head>
    <title>Tables in JavaScript PPTX Editor</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Tables in JavaScript PPTX Editor">
    <meta name="author" content="Syncfusion">
    <link href="https://cdn.syncfusion.com/ej2/ej2-pptxeditor/styles/material3.css" rel="stylesheet">
    <script src="https://cdn.syncfusion.com/ej2/dist/ej2.min.js" type="text/javascript"></script>
</head>
<body>
    <button id="insertTable">Insert Table</button>
    <div id="pptx-editor"></div>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>
{% endhighlight %}
{% highlight js tabtitle="index.js" %}
ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar);

var pptxeditor = new ej.pptxeditor.PptxEditor({
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
});
pptxeditor.appendTo('#pptx-editor');

document.getElementById('insertTable').addEventListener('click', function () {
    pptxeditor.insertTable(3, 4);
});
{% endhighlight %}
{% endtabs %}

## Insert Table Using the UI

1. Open the **Insert** tab on the ribbon.
2. In the **Text** group, click **Table** to open the table grid.
3. Hover over the grid to select the required number of rows and columns. The heading displays the selected table size, such as `6x4 Table`.
4. Select the desired cell to insert a table with the selected rows and columns into the current slide.

The grid offers up to 10 columns and 8 rows. To insert a larger table, use the `insertTable` method described above.

## Enter Text in a Table

1. Click a cell in the table to start editing.
2. Type the required text. The text automatically wraps within the cell's width.
3. Click another cell to continue editing.

Each cell contains its own text, allowing you to enter headings, labels, and values independently.
