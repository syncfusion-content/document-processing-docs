---
layout: post
title: Slow or High Memory Large PDFs in Angular PDF Viewer | Syncfusion
description: Troubleshoot slow loading, UI freezes and high memory use with large PDFs in the Angular PDF Viewer by tuning loading, modules and storage.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Slow Loading, Freezing and High Memory Use with Large PDFs in Angular PDF Viewer

Use this page when a large PDF takes a long time to appear, the page freezes while you scroll or zoom, or the browser tab uses a lot of memory. For the full set of recommendations, see [Load large PDF files](../document-handling/load-large-pdf).

## Find the cause

| Symptom | Likely cause | Fix |
|---|---|---|
| A long wait before the first page appears | The whole file downloads before it renders. | Fetch the file as a Blob and load the Blob URL. |
| The first page is slow even after the download | Too many pages render at load. | Lower `initialRenderPages`. |
| The tab freezes while the file loads | Background text work runs for features you do not use. | Remove the modules that you do not need. |
| Memory use is high right after loading | The viewer extracts text and layout data for every page. | Set `extractTextOption` to `None`. |
| Memory grows as users edit | Many annotations, fields and undo steps are stored. | Check `enableLocalStorage`, and destroy the viewer when you finish. |
| Zoom is slow on large pages | Large page images are re-rendered. | Limit `maxZoom`. |

## Steps

1. Load the document as a Blob. Fetch the file, create an object URL with `URL.createObjectURL`, and pass the URL to [`load()`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#load). This is recommended for files above 200 MB.
2. Set [`initialRenderPages`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#initialrenderpages). The default is `2`. The viewer renders other pages as the user scrolls, so a high value only slows the first view. See [Load the first N pages](../how-to/load-n-number-page).
3. Inject only the modules that the page needs. `TextSelection`, `TextSearch`, `ThumbnailView` and `PageOrganizer` start background work. Remove them from the component `providers` array (as `TextSelectionService`, `TextSearchService`, `ThumbnailViewService` and `PageOrganizerService`), and set their `enable...` properties to `false`, when users do not need them. See [Feature modules](../feature-module).
4. Set `extractTextOption` to `None`. The viewer then does not extract or return text and layout data when it loads the PDF, which reduces memory use. The synchronous `findText` method is not available with this option, so use `findTextAsync` for searches. See [Configure ExtractTextOption](../how-to/extract-text-option).
5. Limit zoom with `minZoom` and `maxZoom`. The defaults are `10` and `400`. See [Restrict zoom](../how-to/min-max-zoom).
6. Check `enableLocalStorage`. Its default is `true`, which keeps session data in memory instead of `sessionStorage`. Memory use grows with the number of annotations and fields, so release it when you are done. See [Enable local storage](../how-to/enable-local-storage).
7. Call `destroy()` when the component is destroyed, or `unload()` when you switch documents. Do not keep old viewers in memory.
8. Close other heavy tabs and applications while you test. A device that is short on memory slows every step.

{% tabs %}
{% highlight ts tabtitle="Standalone" %}
import { Component, ViewChild } from '@angular/core';
import {
  PdfViewerComponent,
  PdfViewerModule,
  ToolbarService,
  MagnificationService,
  NavigationService,
  ExtractTextOption
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [ToolbarService, MagnificationService, NavigationService],
  template: `
      <button (click)="loadAsBlob()">Load as Blob</button>
      <ejs-pdfviewer
        #viewer
        id="viewer"
        [resourceUrl]="resource"
        [initialRenderPages]="1"
        [extractTextOption]="extractTextOption"
        [enableTextSearch]="false"
        [enableThumbnail]="false"
        [maxZoom]="200"
        style="height:640px;display:block">
      </ejs-pdfviewer>
  `
})
export class AppComponent {
  public resource: string = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';
  public extractTextOption: ExtractTextOption = ExtractTextOption.None;
  @ViewChild('viewer') viewer!: PdfViewerComponent;

  loadAsBlob(): void {
    const viewer: PdfViewerComponent = this.viewer;
    fetch('https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf')
      .then((response) => response.blob())
      .then((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        viewer.load(blobUrl, null);
      })
      .catch((error) => console.error('Could not load the PDF:', error));
  }
}
{% endhighlight %}
{% endtabs %}

## The document does not load at all

If the viewer stays blank or shows an error, see [Resolve document loading issues](./document-loading-issues) and [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues).

## See also

* [Load large PDF files](../document-handling/load-large-pdf)
* [Configure ExtractTextOption](../how-to/extract-text-option)
* [Active viewport rendering](../how-to/active-viewport-rendering)
* [Feature modules](../feature-module)
