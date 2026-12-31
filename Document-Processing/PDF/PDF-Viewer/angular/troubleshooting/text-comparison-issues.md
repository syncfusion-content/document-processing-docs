---
layout: post
title: Text Comparison Shows Wrong Results in Angular PDF Viewer | Syncfusion
description: Troubleshoot semantic text comparison in the Angular PDF Viewer when it shows no differences, wrong differences, errors or missing highlights.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Fix Text Comparison Problems in Angular PDF Viewer

Use this page when [`semanticTextCompare()`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#semantictextcompare) returns no differences, returns differences that you do not expect, throws an error, or draws no highlights.

## How the comparison works

The comparison extracts the text of both documents page by page and compares it word by word. It reports text that was added, deleted or modified. It does not compare images, colors, fonts or layout. See [Semantic text comparison overview](../semantic-text-comparison/overview).

## The comparison shows no differences

1. Check that both documents contain text. A scanned PDF has no text to extract, so nothing can differ. Use [`extractText`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#extracttext) to check each page. See [Resolve text search and selection problems](./text-search-and-selection-issues).
2. Check that the two viewers hold the documents that you expect. Comparing a file with itself gives no differences.
3. Check what changed. A change in an image, a color or the position of a line is not a text difference.
4. Check the number of differences that the result reports. When it is `0`, the viewer found no text differences. When it is more than `0` but you see no highlights, see the highlight section below.

## The comparison shows wrong or extra differences

1. Compare documents with the same text order. The comparison uses a longest common subsequence algorithm, so text that moves to another page can appear as one deletion and one addition.
2. Check the extracted text. PDFs can store text with extra spaces, split words or different ligatures. Different text extraction results in different differences.
3. Check the PDF generator. Two files with the same visible text can store the text in a different order.

## The comparison throws an error

The method rejects with one of these messages. Handle the rejection with `try` and `catch`.

| Message | Cause | Fix |
|---|---|---|
| `Both viewer instances must be provided for text comparison` | The second viewer is `null` or `undefined`. | Pass a valid viewer reference. |
| `First viewer document not loaded or is empty` | The first document has no pages yet. | Run the comparison after its `documentLoad` event. |
| `Second viewer document not loaded or is empty` | The second document has no pages yet. | Run the comparison after both `documentLoad` events. |
| `Comparison already in progress. Wait for current operation to complete.` | A second call started before the first finished. | Wait for the first promise, or disable the button while it runs. |

## No highlights appear

1. Add `AnnotationService` to the component `providers` array in both viewers. The comparison draws highlights as annotations.
2. Check `enableHighlights`. Its default is `true`. When it is `false`, the method returns the result without drawing.
3. Check the colors and opacity. The defaults are red for the original document, green for the modified document, and an opacity of `0.4`. A color that matches the page, or an opacity near `0`, hides the highlight.
4. Remember that the highlights are temporary. They are not saved in the document, so they disappear when the document reloads. Run the comparison again after a reload.
5. Clear old highlights with [`removeSemanticTextCompare()`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#removesemantictextcompare). The method removes only the highlights that the comparison added.

{% tabs %}
{% highlight ts tabtitle="Standalone" %}
import { Component, ViewChild } from '@angular/core';
import {
  PdfViewerComponent,
  PdfViewerModule,
  ToolbarService,
  AnnotationService,
  TextSelectionService
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [ToolbarService, AnnotationService, TextSelectionService],
  template: `
      <button (click)="compare()">Compare</button>
      <div style="display:flex;height:600px">
        <div style="width:50%">
          <ejs-pdfviewer
            #viewer1
            id="viewer1"
            documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
            [resourceUrl]="resource"
            (documentLoad)="onDocumentLoad()"
            style="height:640px;display:block">
          </ejs-pdfviewer>
        </div>
        <div style="width:50%">
          <ejs-pdfviewer
            #viewer2
            id="viewer2"
            documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
            [resourceUrl]="resource"
            (documentLoad)="onDocumentLoad()"
            style="height:640px;display:block">
          </ejs-pdfviewer>
        </div>
      </div>
  `
})
export class AppComponent {
  public resource: string = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';
  @ViewChild('viewer1') viewer1!: PdfViewerComponent;
  @ViewChild('viewer2') viewer2!: PdfViewerComponent;

  onDocumentLoad(): void {
    const viewer1: PdfViewerComponent = this.viewer1;
    const viewer2: PdfViewerComponent = this.viewer2;
    if (viewer1.pageCount > 0 && viewer2.pageCount > 0) {
      viewer1.syncViewers(viewer2, true);
    }
  }

  async compare(): Promise<void> {
    const viewer1: PdfViewerComponent = this.viewer1;
    const viewer2: PdfViewerComponent = this.viewer2;
    try {
      const result = await viewer1.semanticTextCompare(viewer2, {
        beforeColor: '#ff0000',
        afterColor: '#00aa00',
        beforeColorOpacity: 0.4,
        afterColorOpacity: 0.4,
        enableHighlights: true
      });
      console.log('Differences found:', result.totalTextDiffCount);
    } catch (error) {
      console.error('Comparison failed:', error);
    }
  }
}
{% endhighlight %}
{% endtabs %}

N> The two viewers in the example load the same file, so the comparison reports `0` differences. Replace one `documentPath` with the file that you want to compare.

## The two viewers scroll or zoom separately

Call [`syncViewers(targetViewer, true)`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#syncviewers) after both documents load. Pass `false` to stop the synchronization.

## See also

* [Semantic text comparison overview](../semantic-text-comparison/overview)
* [Highlight differences](../semantic-text-comparison/highlight-differences)
* [Programmatically get differences](../semantic-text-comparison/programmatically-get-differences)
