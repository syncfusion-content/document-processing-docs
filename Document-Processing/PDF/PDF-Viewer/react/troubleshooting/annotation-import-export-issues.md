---
layout: post
title: Annotation Import or Export Fails in React PDF Viewer | Syncfusion
description: Troubleshoot annotation import and export failures in the React PDF Viewer, including format mismatches, timing, events and bounds.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotation Import and Export Failures in React PDF Viewer

Use this page when [`importAnnotation`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#importannotation) or [`exportAnnotation`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#exportannotation) does nothing, reports an error, or produces a file that looks wrong.

## Find the error first

The viewer raises events for each stage. Handle the failure events to see the reason.

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { PdfViewerComponent, Inject, Toolbar, Annotation, TextSelection } from '@syncfusion/ej2-react-pdfviewer';

function App() {
  return (
    <PdfViewerComponent
      id="container"
      documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
      resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
      importStart={(args) => console.log('Import started', args.importData)}
      importSuccess={() => console.log('Import finished')}
      importFailed={(args) => console.error('Import failed:', args.errorDetails)}
      exportSuccess={() => console.log('Export finished')}
      exportFailed={(args) => console.error('Export failed:', args.errorDetails)}
      style={{ height: '640px' }}>
      <Inject services={[Toolbar, Annotation, TextSelection]} />
    </PdfViewerComponent>
  );
}

ReactDOM.createRoot(document.getElementById('sample')).render(<App />);
{% endraw %}
{% endhighlight %}
{% endtabs %}

## Import does nothing or fails

1. Confirm the `Annotation` module is in `Inject`. Without it the viewer writes a module warning to the browser console and skips the call.
2. Call the import after the document loads, for example inside the [`documentLoad`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#documentload) event.
3. Pass the format when the data is a string. Use `AnnotationDataFormat.Json` or `AnnotationDataFormat.Xfdf` as the second argument.
4. Import only data that matches its format. XFDF data must be XFDF content, and JSON data must be JSON that the viewer exported.
5. When you import an object, use an object from [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#exportannotationsasobject). The viewer cannot re-import objects built by hand. See [Import annotations](../annotation/export-import/import-annotation).
6. Check the file path or the Base64 string. A path that returns a 404, or a file that the browser blocks with CORS, produces an `importFailed` event.

## Export produces nothing or the wrong data

1. Confirm the `Annotation` module is in `Inject`.
2. Export after the user or your code has added at least one annotation.
3. Choose the format you need. `exportAnnotation(AnnotationDataFormat.Xfdf)` exports XFDF. Any other value, including no value, exports JSON.
4. Check [`exportStart`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#exportstart). Setting `args.cancel = true` stops the export.
5. To change the file name, set `exportAnnotationFileName`.

## Imported annotations are in the wrong place

Bounds from another tool or from the PDF Library use different units. See [Convert PDF Library bounds to PDF Viewer bounds](../how-to/convert-pdf-library-bounds-to-pdf-viewer-bounds).

## See also

* [Export annotations](../annotation/export-import/export-annotation)
* [Import annotations](../annotation/export-import/import-annotation)
* [Import and export events](../annotation/export-import/export-import-events)
* [Import and export annotations how-to](../how-to/import-export-annotation)
