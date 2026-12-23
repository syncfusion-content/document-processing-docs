---
layout: post
title: Reorder Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to reorder pages by dragging their thumbnails, or move them in code, in the Organize Pages view of the Syncfusion® .NET MAUI PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Reorder Pages in .NET MAUI PDF Viewer

Reordering changes the reading order of a document. Use it to move a page that was scanned out of place, or to group related pages together. In the Organize Pages view you drag thumbnails to a new position. In code, you can move one or more pages to a target index. The new order is applied to the document when you save.

## Reorder pages in the view

To move a page, follow these steps.

1. Open the Organize Pages view.
2. Drag a page thumbnail to the position where you want it. A highlight shows where the page will be placed.
3. Release the thumbnail. The thumbnails update to show the new order.
4. Choose **Save** in the footer to apply the change to the open document.

### Move several pages together

Select the pages first, then drag one of them. Every selected page moves together, and the selected pages keep their order relative to each other.

### Reorder on a mobile device

On iOS, press and hold a thumbnail, then drag it to the new position. On Android, drag the thumbnail to the new position. Press and hold a thumbnail on Android to open its page actions instead.

## Move pages in code

To move pages in code, call [MovePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). Pass the zero-based indexes of the pages to move, and the zero-based `targetIndex` where they should start. The moved pages keep their relative order.

{% tabs %}
{% highlight C# %}
async void MovePagesButtonClicked(object sender, EventArgs e)
{
    int[] pagesToMove = { 2, 3, 4 };
    await PdfViewer.PageOrganizer.MovePagesAsync(pagesToMove, targetIndex: 10);
}
{% endhighlight %}
{% endtabs %}

N> When [CanRearrange](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, pages cannot be dragged in the Organize Pages view.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Insert blank pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-insert-blank-pages)
- [Duplicate pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-duplicate-pages)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
