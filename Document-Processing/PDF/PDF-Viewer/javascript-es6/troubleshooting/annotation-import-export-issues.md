---
layout: post
title: Annotation Import Issues in JavaScript ES6 PDF Viewer | Syncfusion
description: Troubleshoot annotation import and export failures in the JavaScript ES6 PDF Viewer, including format mismatches, timing, events and bounds.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotation Import and Export Failures in JavaScript ES6 PDF Viewer

Use this page when [`importAnnotation`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#importannotation) or [`exportAnnotation`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportannotation) does nothing, reports an error, or produces a file that looks wrong.

## Find the error first

The viewer raises events for each stage. Handle the failure events to see the reason.

```html
<div id="PdfViewer" style="height:640px"></div>
```

{% tabs %}
{% highlight ts tabtitle="Standalone" %}
import {
  PdfViewer,
  Toolbar,
  Annotation,
  TextSelection,
  ExportFailureEventArgs,
  ImportFailureEventArgs,
  ImportStartEventArgs
} from '@syncfusion/ej2-pdfviewer';

PdfViewer.Inject(Toolbar, Annotation, TextSelection);

function onImportStart(args: ImportStartEventArgs): void {
  console.log('Import started', args.importData);
}

function onImportSuccess(): void {
  console.log('Import finished');
}

function onImportFailed(args: ImportFailureEventArgs): void {
  console.error('Import failed:', args.errorDetails);
}

function onExportSuccess(): void {
  console.log('Export finished');
}

function onExportFailed(args: ExportFailureEventArgs): void {
  console.error('Export failed:', args.errorDetails);
}

let viewer: PdfViewer = new PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib',
  importStart: onImportStart,
  importSuccess: onImportSuccess,
  importFailed: onImportFailed,
  exportSuccess: onExportSuccess,
  exportFailed: onExportFailed
});
viewer.appendTo('#PdfViewer');
{% endhighlight %}
{% endtabs %}

## Import does nothing or fails

1. Confirm `Annotation` is passed to `PdfViewer.Inject` before you create the viewer. Without it the viewer writes a module warning to the browser console and skips the call.
2. Call the import after the document loads, for example inside the [`documentLoad`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#documentload) event.
3. Pass the format when the data is a string. Use `AnnotationDataFormat.Json` or `AnnotationDataFormat.Xfdf` as the second argument.
4. Import only data that matches its format. XFDF data must be XFDF content, and JSON data must be JSON that the viewer exported.
5. When you import an object, use an object from [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportannotationsasobject). The viewer cannot re-import objects built by hand. See [Import annotations](../annotations/export-import/import-annotation).
6. Check the file path or the Base64 string. A path that returns a 404, or a file that the browser blocks with CORS, produces an `importFailed` event.

## Export produces nothing or the wrong data

1. Confirm `Annotation` is passed to `PdfViewer.Inject` before you create the viewer.
2. Export after the user or your code has added at least one annotation.
3. Choose the format you need. `exportAnnotation(AnnotationDataFormat.Xfdf)` exports XFDF. Any other value, including no value, exports JSON.
4. Check [`exportStart`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportstart). Setting `args.cancel = true` stops the export.
5. To change the file name, set `exportAnnotationFileName`.

## Imported annotations are in the wrong place

Bounds from another tool or from the PDF Library use different units. See [Convert PDF Library bounds to PDF Viewer bounds](../how-to/convert-pdf-library-bounds-to-pdf-viewer-bounds-ts).

## See also

* [Export annotations](../annotations/export-import/export-annotation)
* [Import annotations](../annotations/export-import/import-annotation)
* [Import and export events](../annotations/export-import/export-import-events)
* [Import and export annotations how-to](../how-to/import-export-annotation-ts)
