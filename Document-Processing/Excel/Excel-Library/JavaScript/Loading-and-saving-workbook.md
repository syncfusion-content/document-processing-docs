---
title: Workbooks in JavaScript Excel Library | Syncfusion
description: Create, open, and save Excel workbooks with the Syncfusion JavaScript Excel Library in Node.js and browser environments.
platform: document-processing
control: Excel
documentation: ug
---

# Workbooks in JavaScript Excel Library

The [JavaScript Excel Library](https://www.syncfusion.com/document-sdk/javascript-excel-library) creates, opens, and saves Microsoft Excel (`.xlsx`) workbooks in Node.js and browser environments. You can start from a blank workbook or load an existing file from bytes or a file path, then save the result as bytes or back to disk.

N> Opening and saving with a file path require the Node.js file system module, so the snippets on this page that save to a path run only in Node.js. In a browser, open a workbook from a `Uint8Array` or `ArrayBuffer`, and save it with the parameterless `save()` overload that returns bytes.

## Create a New Workbook

A new workbook starts with one visible worksheet named Sheet1. You can write cells on that sheet immediately, then add more sheets as needed.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

// Create a new workbook with one sheet named Sheet1
const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Write a value
sheet.cell('A1').value = 'Hello Excel';

// Save as bytes (browser or Node.js)
const bytes: Uint8Array = await workbook.save();
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

// Create a new workbook with one sheet named Sheet1
const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Write a value
sheet.cell('A1').value = 'Hello Excel';

// Save as bytes (browser or Node.js)
const bytes = await workbook.save();
{% endhighlight %}
{% endtabs %}

## Open from Bytes

Opening from bytes loads an existing .xlsx file from memory. This approach works in both browser and Node.js environments when the file is already available as binary data.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { readFile } from 'node:fs/promises';
import { Workbook } from '@syncfusion/ej2-xlsx';

// Read the .xlsx file as bytes. Any Uint8Array or ArrayBuffer of an .xlsx file works.
const data = await readFile('./data/Input.xlsx');
const workbook: Workbook = await Workbook.open(data);
const sheet = workbook.sheet(0);

// Read a cell value
const value = sheet.cell('A1').value;

// Save the workbook.
await workbook.save('OpenFromBytes.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { readFile } from 'node:fs/promises';
import { Workbook } from '@syncfusion/ej2-xlsx';

// Read the .xlsx file as bytes. Any Uint8Array or ArrayBuffer of an .xlsx file works.
const data = await readFile('./data/Input.xlsx');
const workbook = await Workbook.open(data);
const sheet = workbook.sheet(0);

// Read a cell value
const value = sheet.cell('A1').value;

// Save the workbook.
await workbook.save('OpenFromBytes.xlsx');
{% endhighlight %}
{% endtabs %}

## Open a File (Node.js)

In Node.js, you can open a workbook from a path on disk and save changes to a path. The parent folder must already exist when you save to a new location.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

// Open an existing workbook from disk
const workbook: Workbook = await Workbook.open('./data/Input.xlsx');

// Modify content
workbook.sheet(0).cell('A1').value = 'Updated';

// Save to a new path
await workbook.save('./data/Output.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

// Open an existing workbook from disk
const workbook = await Workbook.open('./data/Input.xlsx');

// Modify content
workbook.sheet(0).cell('A1').value = 'Updated';

// Save to a new path
await workbook.save('./data/Output.xlsx');
{% endhighlight %}
{% endtabs %}

## Save as Bytes

Saving as bytes produces the complete .xlsx package in memory. Use the result for browser downloads, uploads, or any custom storage path you control.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
workbook.sheet(0).cell('A1').value = 'Report';

const bytes: Uint8Array = await workbook.save();
// Use bytes for download, storage, or further processing
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
workbook.sheet(0).cell('A1').value = 'Report';

const bytes = await workbook.save();
// Use bytes for download, storage, or further processing
{% endhighlight %}
{% endtabs %}

## Document Properties

Set the workbook author, keywords, and other metadata with built-in and custom document properties. See [Document Properties](working-with-document-properties).

## Date System (1904)

Excel can interpret date serial numbers with the 1900 or 1904 date system. The 1900 system is the default; switch only when you need compatibility with workbooks that use 1904 dates.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
workbook.date1904 = false;

// Save the workbook.
await workbook.save('DateSystem.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
workbook.date1904 = false;

// Save the workbook.
await workbook.save('DateSystem.xlsx');
{% endhighlight %}
{% endtabs %}

## Active Sheet

The active sheet is the worksheet Excel displays first when the workbook opens. Set it when users should land on a specific tab instead of the first sheet.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sales = workbook.addSheet('Sales');
workbook.activeSheet = sales;

// Save the workbook.
await workbook.save('ActiveSheet.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sales = workbook.addSheet('Sales');
workbook.activeSheet = sales;

// Save the workbook.
await workbook.save('ActiveSheet.xlsx');
{% endhighlight %}
{% endtabs %}

## See Also

* [Worksheets](working-with-worksheets)
* [Document Properties](working-with-document-properties)
* [Security](working-with-worksheet-and-workbook-protection)
* [Excel to CSV Conversion](https://help.syncfusion.com/document-processing/excel/conversions/excel-to-csv/javascript/excel-to-csv-conversion)
* [Known Exceptions](known-exceptions)
