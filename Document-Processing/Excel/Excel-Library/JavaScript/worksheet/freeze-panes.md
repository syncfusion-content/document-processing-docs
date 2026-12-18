---
title: Freeze Panes in JavaScript Excel Library | Syncfusion
description: Freeze panes describe how the Syncfusion JavaScript Excel Library keeps rows and columns visible while a worksheet scrolls.
platform: document-processing
control: Excel
documentation: ug
---

# Freeze Panes in JavaScript Excel Library

Freezing rows or columns keeps selected worksheet areas visible while the remaining content is scrolled. This is useful for keeping headings or labels visible in large worksheets. Using the library, you can **freeze rows, columns, or both at a cell position**.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Freeze so rows above and columns left of the anchor stay fixed
sheet.freeze.freezeAt('B2');

// Or set frozen row/column counts
sheet.freeze.freezePanes({ rows: 1, columns: 1 });

// Clear freeze
sheet.freeze.unfreeze();

// Save the workbook.
await workbook.save('FreezeRowsAndColumns.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Freeze so rows above and columns left of the anchor stay fixed
sheet.freeze.freezeAt('B2');

// Or set frozen row/column counts
sheet.freeze.freezePanes({ rows: 1, columns: 1 });

// Clear freeze
sheet.freeze.unfreeze();

// Save the workbook.
await workbook.save('FreezeRowsAndColumns.xlsx');
{% endhighlight %}
{% endtabs %}

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## See Also

* [Worksheets](/document-processing/excel/excel-library/javascript/worksheets)
