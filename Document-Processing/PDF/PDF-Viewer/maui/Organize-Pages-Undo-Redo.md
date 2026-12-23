---
layout: post
title: Undo and Redo Page Changes in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to undo and redo page changes made in the Organize Pages view of the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Undo and Redo Page Changes in .NET MAUI PDF Viewer

Undo and redo let users step back from a page mistake and reapply a change they undid. The Organize Pages view keeps a history of its page changes, so a wrong rotation, a removed page, or an import can be reversed before the document is saved.

The history covers the changes that alter the pages: reordering, rotating, inserting blank pages, duplicating, removing, and importing. Extracting does not change the open document, so it is not part of the history.

N> The **Undo** and **Redo** buttons in the Organize Pages view apply only to page changes. They are separate from the **Undo** and **Redo** buttons in the main toolbar, which apply to annotations.

## Undo a page change

To undo the most recent page change, choose **Undo** in the Organize Pages toolbar. The change is reversed, and the thumbnails show the earlier state. Choose **Undo** again to step back further.

![Undo button in the Organize Pages toolbar](Images/Organize-Pages/undo-pages.png)

## Redo a page change

To reapply a change that you undid, choose **Redo** in the Organize Pages toolbar. Redo reapplies the change that was most recently undone.

![Redo button in the Organize Pages toolbar](Images/Organize-Pages/redo-pages.png)

## Undo and redo in code

Use [CanUndo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_CanUndo) and [CanRedo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_CanRedo) to check whether a change can be undone or redone. Then call `UndoAsync` or `RedoAsync` on the [PageOrganizer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) instance.

{% tabs %}
{% highlight C# %}
async void UndoPageChangeButtonClicked(object sender, EventArgs e)
{
    if (PdfViewer.PageOrganizer.CanUndo)
    {
        await PdfViewer.PageOrganizer.UndoAsync();
    }
}

async void RedoPageChangeButtonClicked(object sender, EventArgs e)
{
    if (PdfViewer.PageOrganizer.CanRedo)
    {
        await PdfViewer.PageOrganizer.RedoAsync();
    }
}
{% endhighlight %}
{% endtabs %}

Both methods accept an optional `CancellationToken`. Check `CanUndo` or `CanRedo` before you call them, as the samples do.

To tell an undo or redo apart from a new change, read the `IsUndo` or `IsRedo` property in the `PagesModified` event arguments. See Organize Pages events.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Reorder pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-reorder-pages)
- [Remove pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-remove-pages)
- [Organize Pages events](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events)
- [Undo and Redo annotations](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/undo-redo)
