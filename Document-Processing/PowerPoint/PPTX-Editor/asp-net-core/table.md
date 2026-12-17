---
layout: post
title: Tables in ASP.NET Core PPTX Editor | Syncfusion
description: Learn how to insert a table into a slide and work with its cells, rows, and columns in the Syncfusion ASP.NET Core PPTX Editor control.
control: Tables
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Tables in ASP.NET Core PPTX Editor

The ASP.NET Core PPTX Editor allows users to insert and edit tables in presentation slides. Tables organize data into rows and columns, making it easier to compare values and present information clearly.

This section explains how to insert tables through the editor ribbon, and how to add and edit text within table cells.

N> Inject the `Editor` module to insert a table and edit table contents.

## Insert Table

Insert a table from the **Insert** tab or from code. Use the `insertTable` method with the number of rows and columns. The editor places the table on the current slide.

{% tabs %}
{% highlight cshtml tabtitle="index.cshtml" %}

<button type="button" onclick="addTable()">Insert Table</button>

<ejs-pptxeditor id="pptxeditor"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
</ejs-pptxeditor>

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Editor);

    function getPptxEditor() {
        return document.getElementById('pptxeditor').ej2_instances[0];
    }

    function addTable() {
        // Insert a table with 3 rows and 4 columns.
        getPptxEditor().insertTable(3, 4);
    }
</script>

{% endhighlight %}
{% endtabs %}

## Insert Table Using the UI

1. Open the **Insert** tab on the ribbon.
2. In the **Text** group, click **Table** to open the table grid.
3. Hover over the grid to select the required number of rows and columns. The heading displays the selected table size, such as `6x4 Table`.
4. Select the desired cell to insert a table with the selected rows and columns into the current slide.

The grid offers up to 10 columns and 8 rows.

![Insert Table](../images/Table.png)

## Enter Text in a Table

1. Click a cell in the table to start editing.
2. Type the required text. The text automatically wraps within the cell's width.
3. Click another cell to continue editing.

Each cell contains its own text, allowing you to enter headings, labels, and values independently.
