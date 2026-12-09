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

Undo and redo let users step back from a page mistake and reapply a change they undid. The Organize Pages view keeps a history of its page changes, so a wrong rotation, a removed page, or a misplaced import can be reversed before the document is saved.

The history covers the changes that alter the pages: reordering, rotating, inserting blank pages, duplicating, removing, and importing. Extracting does not change the open document, so it is not part of the history.

N> The **Undo** and **Redo** buttons in the Organize Pages view apply only to page changes. They are separate from the **Undo** and **Redo** buttons in the main toolbar, which apply to annotations.

## Undo and redo in the view

Choose **Undo** to revert the most recent page change. Choose **Redo** to reapply the change that was most recently undone. Both buttons are in the Organize Pages command toolbar.

## Undo and redo in code

Use [CanUndo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_CanUndo) and [CanRedo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_CanRedo) to check whether a change can be undone or redone. Then call `UndoAsync` or `RedoAsync` on the [PageOrganizer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) instance.

{% tabs %}
{% highlight C# %}
async void UndoButtonClicked(object sender, EventArgs e)
{
    if (PdfViewer.PageOrganizer.CanUndo)
    {
        await PdfViewer.PageOrganizer.UndoAsync();
    }
}

async void RedoButtonClicked(object sender, EventArgs e)
{
    if (PdfViewer.PageOrganizer.CanRedo)
    {
        await PdfViewer.PageOrganizer.RedoAsync();
    }
}
{% endhighlight %}
{% endtabs %}

Both methods accept an optional `CancellationToken`. Calling `UndoAsync` when there is nothing to undo, or `RedoAsync` when there is nothing to redo, throws an `InvalidOperationException`. Check `CanUndo` or `CanRedo` first to avoid the exception.

To tell an undo or redo apart from a new change, read the `IsUndo` or `IsRedo` property in the `PagesModified` event arguments. See Organize Pages events.

## See Also

- Organize Pages in .NET MAUI PDF Viewer
- Remove pages
- Organize Pages events
- [Undo and Redo annotations](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/undo-redo)
