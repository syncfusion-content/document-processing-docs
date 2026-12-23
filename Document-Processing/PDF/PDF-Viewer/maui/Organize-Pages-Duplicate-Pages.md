---
layout: post
title: Duplicate Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to duplicate pages in the Organize Pages view or in code, keeping each copy's content and annotations, in the Syncfusion® .NET MAUI PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Duplicate Pages in .NET MAUI PDF Viewer

Duplicate pages to reuse their content elsewhere in the same document, such as a repeated form page or a template. Each copy has the same content as its original, so you do not have to rebuild the page.

## Duplicate pages in the view

To duplicate pages, follow these steps.

1. Select the pages to duplicate. To duplicate a single page, you can use that page's own action instead.
2. Choose **Duplicate** in the toolbar, or choose **Duplicate page** in the page's actions.
3. Each copy appears immediately after its original page, and the page count in the footer increases.

![Duplicate the selected pages in the Organize Pages view](Images/Organize-Pages/duplicate-pages.png)

When several pages are selected, every selected page is copied in page order. For example, if pages 1 and 2 are selected, the result is 1, copy of 1, 2, copy of 2.

## Duplicate pages in code

To duplicate pages in code, call [DuplicatePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with the zero-based indexes of the pages to copy.

{% tabs %}
{% highlight C# %}
async void DuplicatePagesButtonClicked(object sender, EventArgs e)
{
    int[] pagesToDuplicate = { 1, 2 };
    await PdfViewer.PageOrganizer.DuplicatePagesAsync(pagesToDuplicate);
}
{% endhighlight %}
{% endtabs %}

N> When [CanDuplicate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, the duplicate controls are disabled in the Organize Pages view, and calling `DuplicatePagesAsync` throws an `InvalidOperationException`.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Reorder pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-reorder-pages)
- [Remove pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-remove-pages)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
