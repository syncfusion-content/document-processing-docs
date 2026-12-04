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

The Organize Pages view keeps a history of page changes, so users can step back from a mistake and reapply a change they undid. Undo and redo cover the page operations performed in the view, including rearranging, rotating, inserting, duplicating, deleting, and importing pages.

N> Organize Pages is available on Android, iOS, macOS (Mac Catalyst), and Windows.

## Undo and redo from the toolbar

Choose **Undo** to revert the most recent page change. Choose **Redo** to reapply the change that was most recently undone. The buttons are in the Organize Pages command toolbar.

N> The **Undo** and **Redo** buttons in the Organize Pages view apply only to page changes. They are separate from the **Undo** and **Redo** buttons in the main toolbar, which apply to annotations.

## Check and run undo and redo in code

Use [CanUndo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_CanUndo) and [CanRedo](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_CanRedo) to check whether an operation is available. Then call `UndoAsync` or `RedoAsync` on the [PageOrganizer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) instance.

{% tabs %}
{% highlight C# hl_lines="3 8" %}
if (PdfViewer.PageOrganizer.CanUndo)
{
    await PdfViewer.PageOrganizer.UndoAsync();
}

if (PdfViewer.PageOrganizer.CanRedo)
{
    await PdfViewer.PageOrganizer.RedoAsync();
}
{% endhighlight %}
{% endtabs %}

Both methods accept an optional `CancellationToken`. Calling `UndoAsync` when there is nothing to undo, or `RedoAsync` when there is nothing to redo, throws an `InvalidOperationException`. Check `CanUndo` or `CanRedo` first to avoid the exception.

To tell an undo or redo apart from a new change, read the `IsUndo` or `IsRedo` property in the [PagesModified](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events) event arguments.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Edit pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit)
- [Organize Pages events](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events)
- [Undo and Redo annotations](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/undo-redo)
