---
layout: post
title: Annotation Import or Export Fails in Angular PDF Viewer | Syncfusion
description: Troubleshoot annotation import and export failures in the Angular PDF Viewer, including format mismatches, timing, events and bounds.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotation Import and Export Failures in Angular PDF Viewer

Use this page when [`importAnnotation`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#importannotation) or [`exportAnnotation`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#exportannotation) does nothing, reports an error, or produces a file that looks wrong.

## Find the error first

The viewer raises events for each stage. Handle the failure events to see the reason.

{% tabs %}
{% highlight ts tabtitle="Standalone" %}
import { Component, ViewChild } from '@angular/core';
import {
  PdfViewerComponent,
  PdfViewerModule,
  ToolbarService,
  AnnotationService,
  TextSelectionService,
  ExportFailureEventArgs,
  ImportFailureEventArgs,
  ImportStartEventArgs
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [ToolbarService, AnnotationService, TextSelectionService],
  template: `
      <ejs-pdfviewer
        #viewer
        id="viewer"
        [documentPath]="document"
        [resourceUrl]="resource"
        (importStart)="onImportStart($event)"
        (importSuccess)="onImportSuccess()"
        (importFailed)="onImportFailed($event)"
        (exportSuccess)="onExportSuccess()"
        (exportFailed)="onExportFailed($event)"
        style="height:640px;display:block">
      </ejs-pdfviewer>
  `
})
export class AppComponent {
  public document: string = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';
  @ViewChild('viewer') viewer!: PdfViewerComponent;

  onImportStart(args: ImportStartEventArgs): void {
    console.log('Import started', args.importData);
  }

  onImportSuccess(): void {
    console.log('Import finished');
  }

  onImportFailed(args: ImportFailureEventArgs): void {
    console.error('Import failed:', args.errorDetails);
  }

  onExportSuccess(): void {
    console.log('Export finished');
  }

  onExportFailed(args: ExportFailureEventArgs): void {
    console.error('Export failed:', args.errorDetails);
  }
}
{% endhighlight %}
{% endtabs %}

## Import does nothing or fails

1. Confirm `AnnotationService` is in the component `providers` array. Without it the viewer writes a module warning to the browser console and skips the call.
2. Call the import after the document loads, for example inside the [`documentLoad`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#documentload) event.
3. Pass the format when the data is a string. Use `AnnotationDataFormat.Json` or `AnnotationDataFormat.Xfdf` as the second argument.
4. Import only data that matches its format. XFDF data must be XFDF content, and JSON data must be JSON that the viewer exported.
5. When you import an object, use an object from [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#exportannotationsasobject). The viewer cannot re-import objects built by hand. See [Import annotations](../annotation/export-import/import-annotation).
6. Check the file path or the Base64 string. A path that returns a 404, or a file that the browser blocks with CORS, produces an `importFailed` event.

## Export produces nothing or the wrong data

1. Confirm `AnnotationService` is in the component `providers` array.
2. Export after the user or your code has added at least one annotation.
3. Choose the format you need. `exportAnnotation(AnnotationDataFormat.Xfdf)` exports XFDF. Any other value, including no value, exports JSON.
4. Check [`exportStart`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#exportstart). Setting `args.cancel = true` stops the export.
5. To change the file name, set `exportAnnotationFileName`.

## Imported annotations are in the wrong place

Bounds from another tool or from the PDF Library use different units. See [Convert PDF Library bounds to PDF Viewer bounds](../how-to/convert-pdf-library-bounds-to-pdf-viewer-bounds).

## See also

* [Export annotations](../annotation/export-import/export-annotation)
* [Import annotations](../annotation/export-import/import-annotation)
* [Import and export events](../annotation/export-import/export-import-events)
* [Import and export annotations how-to](../how-to/import-export-annotation)
