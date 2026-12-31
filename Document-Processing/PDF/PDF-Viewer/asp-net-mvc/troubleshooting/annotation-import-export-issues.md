---
layout: post
title: Annotation Import Export Issues in ASP.NET MVC PDF Viewer | Syncfusion
description: Troubleshoot annotation import and export failures in the ASP.NET MVC PDF Viewer, including format mismatches, timing, events and bounds.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotation Import and Export Failures in ASP.NET MVC PDF Viewer

Use this page when [`importAnnotation`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#importannotation) or [`exportAnnotation`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportannotation) does nothing, reports an error, or produces a file that looks wrong.

## Find the error first

The viewer raises events for each stage. Handle the failure events to see the reason.

{% tabs %}
{% highlight cshtml tabtitle="Standalone" %}
<div style="width:100%;height:640px">
    @Html.EJS().PdfViewer("container").DocumentPath("https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf").ResourceUrl("https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib").ImportStart("onImportStart").ImportSuccess("onImportSuccess").ImportFailed("onImportFailed").ExportSuccess("onExportSuccess").ExportFailed("onExportFailed").Render()
</div>

<script>
    function onImportStart(args) {
        console.log('Import started', args.importData);
    }

    function onImportSuccess() {
        console.log('Import finished');
    }

    function onImportFailed(args) {
        console.error('Import failed:', args.errorDetails);
    }

    function onExportSuccess() {
        console.log('Export finished');
    }

    function onExportFailed(args) {
        console.error('Export failed:', args.errorDetails);
    }
</script>
{% endhighlight %}
{% endtabs %}

## Import does nothing or fails

1. Confirm `enableAnnotation` is not `false`. When it is `false`, the viewer writes a module warning to the browser console and skips the call.
2. Call the import after the document loads, for example inside the [`documentLoad`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#documentload) event.
3. Pass the format when the data is a string. Use `AnnotationDataFormat.Json` or `AnnotationDataFormat.Xfdf` as the second argument.
4. Import only data that matches its format. XFDF data must be XFDF content, and JSON data must be JSON that the viewer exported.
5. When you import an object, use an object from [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportannotationsasobject). The viewer cannot re-import objects built by hand.
6. Check the file path or the Base64 string. A path that returns a 404, or a file that the browser blocks with CORS, produces an `importFailed` event.

## Export produces nothing or the wrong data

1. Confirm `enableAnnotation` is not `false`.
2. Export after the user or your code has added at least one annotation.
3. Choose the format you need. `exportAnnotation(AnnotationDataFormat.Xfdf)` exports XFDF. Any other value, including no value, exports JSON.
4. Check [`exportStart`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportstart). Setting `args.cancel = true` stops the export.
5. To change the file name, set `exportAnnotationFileName`.

## Imported annotations are in the wrong place

Bounds from another tool or from the PDF Library use different units. See [Convert PDF Library bounds to PDF Viewer bounds](../how-to/convert-pdf-library-bounds-to-pdf-viewer-bounds).

## See also

* [Import and export annotations how-to](../how-to/import-export-annotation)
