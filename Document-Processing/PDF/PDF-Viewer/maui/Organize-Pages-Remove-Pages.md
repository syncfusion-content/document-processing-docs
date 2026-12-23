---
layout: post
title: Remove Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to remove pages in the Organize Pages view or in code, and restore them with undo, in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Remove Pages in .NET MAUI PDF Viewer

Remove pages that are no longer needed before you share or save the document, such as blank scans or duplicate pages. You can remove several selected pages at once, or a single page from its own actions. A removal can be reversed with undo.

## Remove pages in the view

To remove pages, follow these steps.

1. Select the pages to remove. To remove one page, use that page's own action instead.
2. Choose **Delete** in the toolbar, or choose **Delete page** in the page's actions.
3. The pages are removed from the thumbnail grid, and the page count in the footer decreases. Choose **Undo** to restore them.

![Remove the selected pages in the Organize Pages view](Images/Organize-Pages/remove-pages.png)

A document must keep at least one page. If the removal would delete every page, the operation fails and no pages are removed.

## Restore removed pages

A removal is part of the page history. Choose **Undo** to restore the removed pages, and **Redo** to remove them again. See Undo and redo pages.

## Remove pages in code

To remove pages in code, call [DeletePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with the zero-based indexes of the pages to remove.

{% tabs %}
{% highlight C# %}
async void DeletePagesButtonClicked(object sender, EventArgs e)
{
    int[] pagesToDelete = { 4, 5 };
    await PdfViewer.PageOrganizer.DeletePagesAsync(pagesToDelete);
}
{% endhighlight %}
{% endtabs %}

N> When [CanDelete](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, the delete controls are disabled in the Organize Pages view, and calling `DeletePagesAsync` throws an `InvalidOperationException`.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Undo and redo pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-undo-redo)
- [Reorder pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-reorder-pages)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
