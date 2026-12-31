---
layout: post
title: Annotations Not Saved or Misplaced in React PDF Viewer | Syncfusion
description: Fix annotations that disappear after a reload, are missing from the saved PDF, or appear in the wrong position in the React PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotations That Are Not Saved or Appear in the Wrong Position in React PDF Viewer

Annotations that users add exist in the viewer in the browser. They become part of a PDF only when you download or save the document, or when you export them and import them again later. Use this page to find out why annotations disappear after a reload, are missing from a saved file, or appear in the wrong place.

## Annotations disappear after a reload

Reloading the page loads the original PDF again, so annotations that were never saved are lost.

1. Save the edited document before the page unloads. Call [`saveAsBlob()`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#saveasblob) and upload the result, or call [`download()`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#download). See [Save PDF files](../save-pdf-files).
2. If you store only the annotations, export them with [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#exportannotationsasobject) and import them again after the next document loads. See [Import annotations](../annotation/export-import/import-annotation).
3. Import in the [`documentLoad`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#documentload) event. A document that is still loading cannot receive annotations.
4. Confirm the `Annotation` module is in `Inject`. Without it, the viewer writes `Module 'Annotation' is not available in PDF Viewer component!` to the browser console and the annotation methods do nothing.

The following example exports the annotations when the user clicks **Save**, and restores them each time a document loads.

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { PdfViewerComponent, Inject, Toolbar, Annotation, TextSelection } from '@syncfusion/ej2-react-pdfviewer';

const STORAGE_KEY = 'savedAnnotations';
let viewer;

function saveAnnotations() {
  viewer.exportAnnotationsAsObject().then((value) => {
    localStorage.setItem(STORAGE_KEY, value);
  });
}

function restoreAnnotations() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    viewer.importAnnotation(JSON.parse(saved));
  }
}

function App() {
  return (
    <div>
      <button onClick={saveAnnotations}>Save</button>
      <PdfViewerComponent
        ref={(scope) => { viewer = scope; }}
        id="container"
        documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
        resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
        documentLoad={restoreAnnotations}
        style={{ height: '640px' }}>
        <Inject services={[Toolbar, Annotation, TextSelection]} />
      </PdfViewerComponent>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('sample')).render(<App />);
{% endraw %}
{% endhighlight %}
{% endtabs %}

## Annotations are missing from the downloaded file

1. Check `annotationSettings.skipDownload`. When it is `true`, annotations are left out of the downloaded PDF. See [Annotation permissions](../annotation/annotation-permission).
2. Check the [`downloadStart`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#downloadstart) event. Setting `args.cancel = true` stops the download.
3. Check `enableDownload`. When it is `false`, `download()` does nothing and `saveAsBlob()` returns `null`.

For more causes, see [Resolve a downloaded file that is missing changes](./downloaded-file-missing-changes).

## Annotations appear in the wrong position

1. Check where the bounds came from. Bounds produced by the PDF Library use different units from the viewer, so annotations that you import or add from library values can land in the wrong place. See [Convert PDF Library bounds to PDF Viewer bounds](../how-to/convert-pdf-library-bounds-to-pdf-viewer-bounds).
2. Import annotations that the viewer exported itself whenever you can. Objects from [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#exportannotationsasobject) keep the viewer's own bounds.
3. Listen to [`annotationAdd`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#annotationadd) and log the bounds. Compare them with the bounds you store to see where the values change.

## See also

* [Save PDF files](../save-pdf-files)
* [Export annotations](../annotation/export-import/export-annotation)
* [Import annotations](../annotation/export-import/import-annotation)
* [Enable local storage](../how-to/enable-local-storage)
