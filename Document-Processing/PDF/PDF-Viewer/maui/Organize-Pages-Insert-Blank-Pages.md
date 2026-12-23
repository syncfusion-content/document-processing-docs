---
layout: post
title: Insert Blank Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to insert blank pages before or after a page in the Organize Pages view of the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Insert Blank Pages in .NET MAUI PDF Viewer

Insert blank pages to leave room for notes, a signature, or new content. A blank page has no content and starts with no rotation. You can insert a blank page before or after any page in the Organize Pages view, or insert several blank pages at once in code.

## Insert a blank page in the view

To insert a blank page next to a page, follow these steps.

1. Open the Organize Pages view and point to the thumbnail of the page that the blank page should be next to. On desktop, the page actions appear on the card. On Android and iOS, press and hold the thumbnail.
2. Select **Insert before** to place the blank page in front of that page, or **Insert after** to place it after that page.
3. The blank page appears at that position, and the pages after it move along. The page count in the footer increases.

![Insert a blank page in the Organize Pages view](Images/Organize-Pages/insert-blank-pages.png)

## Insert blank pages in code

To insert blank pages in code, call [InsertBlankPagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The method takes two arguments:

* `insertIndex`: the zero-based index before which the blank pages are inserted. Use the page count to add the blank pages at the end.
* `count`: the number of blank pages to insert. It must be greater than zero.

`insertIndex` cannot be greater than the page count.

{% tabs %}
{% highlight C# %}
async void InsertBlankPagesButtonClicked(object sender, EventArgs e)
{
    await PdfViewer.PageOrganizer.InsertBlankPagesAsync(insertIndex: 5, count: 2);
}
{% endhighlight %}
{% endtabs %}

## After you insert a blank page

A blank page behaves like any other page. You can reorder it, duplicate it, or remove it before you save. Choose **Undo** to reverse the insertion.

N> When [CanInsert](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, the insert controls are disabled in the Organize Pages view, and calling `InsertBlankPagesAsync` throws an `InvalidOperationException`.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Reorder pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-reorder-pages)
- [Remove pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-remove-pages)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
