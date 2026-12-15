---
layout: post
title: Tables in TypeScript PPTX Editor | Syncfusion
description: Learn how to insert a table into a slide and work with its cells, rows, and columns in the Syncfusion TypeScript PPTX Editor control.
control: Tables
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Tables in TypeScript PPTX Editor

The TypeScript PPTX Editor allows users to insert and edit tables in presentation slides. Tables organize data into rows and columns, making it easier to compare values and present information clearly.

This section explains how to insert tables programmatically or through the editor ribbon, and how to add and edit text within table cells.

N> Inject the `Editor` module to insert a table and edit table contents.

## Insert Table

Insert a table from the **Insert** tab or from code. Use the `insertTable` method with the number of rows and columns. The editor places the table on the current slide.

{% tabs %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Tables in TypeScript PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Tables in TypeScript PPTX Editor" />
    <meta name="author" content="Syncfusion" />
    <link href="https://cdn.syncfusion.com/ej2/ej2-pptxeditor/styles/material3.css" rel="stylesheet" />
</head>

<body>
    <button id="insertTable">Insert Table</button>
    <div id="pptxEditor"></div>
    <script type="module" src="index.ts"></script>
</body>

</html>
{% endhighlight %}
{% highlight ts tabtitle="index.ts" %}
import { PptxEditor, Editor } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(Editor);

let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx',
    enableEditor: true
});
pptxEditor.appendTo('#pptxEditor');

document.getElementById('insertTable')!.addEventListener('click', (): void => {
    pptxEditor.insertTable(3, 4);
});
{% endhighlight %}
{% highlight css tabtitle="CSS" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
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
