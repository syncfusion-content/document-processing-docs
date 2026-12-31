---
layout: post
title: Annotations Not Saved in ASP.NET Core PDF Viewer | Syncfusion
description: Fix annotations that disappear after a reload, are missing from the saved PDF, or appear in the wrong position in the ASP.NET Core PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotations That Are Not Saved or Appear in the Wrong Position in ASP.NET Core PDF Viewer

Annotations that users add exist in the viewer in the browser. They become part of a PDF only when you download or save the document, or when you export them and import them again later. Use this page to find out why annotations disappear after a reload, are missing from a saved file, or appear in the wrong place.

## Annotations disappear after a reload

Reloading the page loads the original PDF again, so annotations that were never saved are lost.

1. Save the edited document before the page unloads. Call [`saveAsBlob()`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#saveasblob) and upload the result, or call [`download()`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#download).
2. If you store only the annotations, export them with [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportannotationsasobject) and import them again after the next document loads. See [Import annotations](../annotation/export-import/import-annotation).
3. Import in the [`documentLoad`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#documentload) event. A document that is still loading cannot receive annotations.
4. Confirm `enableAnnotation` is not `false`. When it is `false`, the viewer writes `Module 'Annotation' is not available in PDF Viewer component!` to the browser console and the annotation methods do nothing.

The following example exports the annotations when the user clicks **Save**, and restores them each time a document loads.

{% tabs %}
{% highlight cshtml tabtitle="Standalone" %}
<button type="button" onclick="saveAnnotations()">Save</button>
<div style="width:100%;height:640px">
    <ejs-pdfviewer id="container"
                   style="height:100%"
                   resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
                   documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
                   documentLoad="restoreAnnotations">
        </ejs-pdfviewer>
</div>

<script>
    function saveAnnotations() {
        var viewer = document.getElementById('container').ej2_instances[0];
        viewer.exportAnnotationsAsObject().then((value) => {
          localStorage.setItem('savedAnnotations', value);
        });
    }

    function restoreAnnotations() {
        var viewer = document.getElementById('container').ej2_instances[0];
        var saved = localStorage.getItem('savedAnnotations');
        if (saved) {
          viewer.importAnnotation(JSON.parse(saved));
        }
    }
</script>
{% endhighlight %}
{% endtabs %}

## Annotations are missing from the downloaded file

1. Check `annotationSettings.skipDownload`. When it is `true`, annotations are left out of the downloaded PDF. See [Annotation permissions](../annotation/annotation-permission).
2. Check the [`downloadStart`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#downloadstart) event. Setting `args.cancel = true` stops the download.
3. Check `enableDownload`. When it is `false`, `download()` does nothing and `saveAsBlob()` returns `null`.

For more causes, see [Resolve a downloaded file that is missing changes](./downloaded-file-missing-changes).

## Annotations appear in the wrong position

1. Check where the bounds came from. Bounds produced by the PDF Library use different units from the viewer, so annotations that you import or add from library values can land in the wrong place. See [Convert PDF Library bounds to PDF Viewer bounds](../how-to/convert-pdf-library-bounds-to-pdf-viewer-bounds).
2. Import annotations that the viewer exported itself whenever you can. Objects from [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportannotationsasobject) keep the viewer's own bounds.
3. Listen to [`annotationAdd`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#annotationadd) and log the bounds. Compare them with the bounds you store to see where the values change.

## See also

* [Export annotations](../annotation/export-import/export-annotation)
* [Import annotations](../annotation/export-import/import-annotation)
* [Enable local storage](../how-to/enable-local-storage)
