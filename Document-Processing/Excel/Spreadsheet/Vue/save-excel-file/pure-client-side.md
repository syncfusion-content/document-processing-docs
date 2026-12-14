---
layout: post
title: Client-Side Export in Vue Spreadsheet | Syncfusion
description: Learn how to export workbook files directly in the browser using the Syncfusion Vue Spreadsheet without configuring a Save service.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Export Excel files using client-side processing in Vue Spreadsheet

The [Vue Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/vue-spreadsheet-editor) component uses a client-side workflow to generate workbook files directly in the browser without sending data to a Save service. When the [allowSave](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#allowsave) property is enabled by default and the [saveUrl](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#saveurl) property is not configured, the Spreadsheet uses its integrated client-side file-generation functionality, which internally uses the [@syncfusion/ej2-xlsx](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/overview) library.

## Advantages of Client-Side Export

Client-side export provides several key advantages over server-side processing:

* **No Server Dependency**: Process Excel files directly in the browser without requiring server endpoints.
* **Reduced Network Overhead**: Avoid uploading workbook data to a server and waiting for server-side file processing.
* **Reduced Infrastructure Costs**: Eliminate the need to deploy and maintain server-side file-processing infrastructure.
* **Enhanced Privacy**: Keep workbook data within the browser during export instead of sending it to a file-processing service.
* **Offline Capability**: Generate and download Excel files without an internet connection.

## How client-side export works

For save processing, the Spreadsheet component maps its in-memory workbook model-including cell data, formulas, styles, formatting, merged cells, and worksheet settings-directly into the @syncfusion/ej2-xlsx workbook object model. The ej2-xlsx library then compiles and generates the fully formatted Excel (.xlsx) binary file directly in the browser without any server dependency.

## Supported formats

Client-side export currently supports:
* Microsoft Excel Workbook (.xlsx)
* Comma-Separated Values (.csv)
* Portable Document Format (.pdf)

> **Note:** The legacy Excel 97-2003 (`.xls`) and Excel Binary (`.xlsb`) formats are not supported in client-side processing. To save a workbook as `.xls`, configure [`saveUrl`](https://ej2.syncfusion.com/documentation/api/spreadsheet#saveurl) and use server-side processing.

## Configure client-side export

Unlike server-side processing, the `saveUrl` must be omitted for client-side processing since there is no server-side request. This approach provides enhanced privacy, improved performance, and reduced infrastructure costs.

```html
<template>
  <ejs-spreadsheet ref="spreadsheet"  />
</template>

<script setup>
import { ref } from 'vue';
import { SpreadsheetComponent as EjsSpreadsheet } from '@syncfusion/ej2-vue-spreadsheet';

const spreadsheet = ref(null);

</script>
```


With this configuration, the Spreadsheet will generate Excel files directly in the browser without requiring server communication.

## Saving Excel files programmatically

To save Excel files programmatically in the Spreadsheet, you can use the [`save`](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#save) method of the Spreadsheet component. When calling this method with client-side processing, the Spreadsheet generates the file directly in the browser and triggers browser download.

```html
<template>
  <ejs-spreadsheet ref="spreadsheet"  />
  <button type="button" @click="save">Save</button>
</template>

<script setup>
import { ref } from 'vue';
import { SpreadsheetComponent as EjsSpreadsheet } from '@syncfusion/ej2-vue-spreadsheet';

const spreadsheet = ref(null);
const save = () => {
  spreadsheet.value.save({ fileName: 'Worksheet', saveType: 'Xlsx' });
};
</script>
```


## Saving Excel files as Blob data

To save an Excel file as blob data, you need to set `needBlobData` to **true** and `isFullPost` to **false** in the `beforeSave` event. Subsequently, you will receive the spreadsheet data as a blob in the [saveComplete](https://ej2.syncfusion.com/vue/documentation/api/spreadsheet#savecomplete) event.

{% tabs %}
{% highlight html tabtitle="Composition API (/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/client-side-save-blob-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (/src/App.vue)" %}
{% include code-snippet/spreadsheet/vue/client-side-save-blob-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/vue/client-side-save-blob-cs1" %}

## Export as CSV

Set `saveType` to `Csv` to export the workbook as a comma-separated values file in the browser. The **File > Save As > CSV** ribbon option is also enabled when `saveUrl` is not configured. The `.csv` extension is added to the file name automatically.

```ts
spreadsheet.value.save({ fileName: 'Worksheet', saveType: 'Csv' });
```

CSV is a plain-text format, so formatting, images, charts, and other rich content are not stored in the exported file.

## Export as PDF

Set `saveType` to `Pdf` to export the workbook as a PDF document in the browser. The `.pdf` extension is added to the file name automatically. Use the `pdfLayoutSettings` option to customize the page layout.

```ts
spreadsheet.value.save({
    fileName: 'Worksheet',
    saveType: 'Pdf',
    pdfLayoutSettings: { orientation: 'Landscape', fitSheetOnOnePage: true }
});
```

* **No server required**: PDF export runs completely on the client side without requiring a `saveUrl` or server-side service.
* **Visible worksheets**: All visible worksheets are exported to PDF; hidden and very hidden worksheets are skipped.
* **Preserved workbook elements**: Cell formatting (fonts, colors, borders, fills, number formats, alignments), merged cells, images, shapes, comments, rich text, hyperlinks, and conditional formatting are preserved in the exported PDF.
* **Page orientation**: Use `pdfLayoutSettings.orientation` to set the page orientation to `Portrait` (default) or `Landscape`.
* **Fit to one page**: Set `pdfLayoutSettings.fitSheetOnOnePage` to **true** to scale each worksheet onto a single PDF page.
* **Gridlines, charts, and headings**: Worksheet gridlines and charts are rendered in the PDF (`includeGridlines: true`, `renderCharts: true`), while row and column headings are turned off by default (`renderHeadings: false`).
* **Blob output**: To get the PDF as a Blob instead of downloading it, set `needBlobData` to **true** in `beforeSave` and read the Blob in `saveComplete`.

## Considerations

1. **Format Limitation**: Client-side export supports XLSX, CSV, and PDF only. The legacy `.xls` and `.xlsb` formats are not supported
2. **No saveUrl Required**: `saveUrl` must not be configured for client-side export

## See also

* [Server-Side Export](./server-side-processing)
