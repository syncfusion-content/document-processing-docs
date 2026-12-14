---
layout: post
title: Tables in Syncfusion Angular PPTX Editor Control | Syncfusion
description: Learn how to insert a table into a slide and work with its cells, rows, and columns in the Syncfusion Angular PPTX Editor control.
control: Tables
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Tables in Angular PPTX Editor

The Angular PPTX Editor lets users add tables to presentation slides. A table presents data in rows and columns, which makes it easy to compare values, summarize results, and organize information on a slide. This page explains how to insert a table into a slide from code and from the editor interface, and how to enter and edit text in its cells.

## Insert Table

Insert a table from the **Insert** tab or from code. Use the `insertTable` method with the number of rows and columns. The editor places the table on the current slide.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
import { Component, ViewChild } from '@angular/core';
import { PptxEditorComponent, EditorService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [PptxEditorComponent],
  providers: [EditorService]
})
export class AppComponent {
  @ViewChild('pptxeditor') editor!: PptxEditorComponent;

  addTable(): void {
    this.editor.insertTable(3, 4);
  }
}
{% endhighlight %}
{% highlight html tabtitle="app.html" %}
<button (click)="addTable()">Insert Table</button>
<ejs-pptxeditor #pptxeditor></ejs-pptxeditor>
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
{% endhighlight %}
{% endtabs %}

## Insert Table Using the UI

1. Open the **Insert** tab on the ribbon.
2. In the **Text** group, select **Table**. A grid of cells opens.
3. Move the pointer over the grid. The heading above the grid shows the number of columns and rows that are highlighted, such as `6x4 Table`. The first number is the number of columns, and the second number is the number of rows. For example, `6x4 Table` creates a table with 6 columns and 4 rows.
4. Select the cell in the grid that matches the table size you need. The editor inserts a table of that size on the current slide.

The grid offers up to 10 columns and 8 rows. To insert a larger table, use the `insertTable` method described above.

## Enter Text in a Table

1. Select a cell in the table.
2. Type the text. The text stays in the cell and wraps inside the cell's width.
3. Select a cell in another position to continue editing there.

Each cell holds its own text, so you can enter labels, headings, and values in any order.
