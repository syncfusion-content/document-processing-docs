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

The Angular PPTX Editor allows users to insert and edit tables in presentation slides. Tables organize data into rows and columns, making it easier to compare values and present information clearly.

This section explains how to insert tables programmatically or through the editor ribbon, and how to add and edit text within table cells.

N> Inject the `EditorService` module to insert a table and edit table contents.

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
2. In the **Text** group, click **Table** to open the table grid.
3. Hover over the grid to select the required number of rows and columns. The heading displays the selected table size, such as `6x4 Table`.
4. Select the desired cell to insert a table with the selected rows and columns into the current slide.

The grid offers up to 10 columns and 8 rows. To insert a larger table, use the `insertTable` method described above.

![Insert Table](../images/Table.png)

## Enter Text in a Table

1. Click a cell in the table to start editing.
2. Type the required text. The text automatically wraps within the cell's width.
3. Click another cell to continue editing.

Each cell contains its own text, allowing you to enter headings, labels, and values independently.
