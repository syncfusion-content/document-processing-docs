---
layout: post
title: Organize Pages Events in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to respond to page changes, undo, and redo with the PagesModified event in the Organize Pages view of the Syncfusion® .NET MAUI PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Organize Pages Events in .NET MAUI PDF Viewer

Use the Organize Pages events to keep your app in step with the pages. The [PagesModified](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) event is raised after each change to the pages, whether the change was made in the view or in code. It tells you which pages changed, how they changed, and whether the change was an undo or a redo. The SaveAsRequested event is raised when Save As generates a new PDF. See Save pages.

## Subscribe to PagesModified

Subscribe to the event on the [PageOrganizer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) instance. The handler receives a [PagesModifiedEventArgs](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PagesModifiedEventArgs.html) object that describes the change.

{% tabs %}
{% highlight C# %}
void SubscribeToPagesModified()
{
    PdfViewer.PageOrganizer.PagesModified += OnPagesModified;
}
{% endhighlight %}
{% endtabs %}

## Event arguments

The `PagesModifiedEventArgs` class provides the following members.

<table>
<tr>
<th>Member</th>
<th>Description</th>
</tr>
<tr>
<td>OperationType</td>
<td>The kind of change. See the list of operation types below.</td>
</tr>
<tr>
<td>OldPageIndexes</td>
<td>The zero-based indexes of the affected pages before the change.</td>
</tr>
<tr>
<td>NewPageIndexes</td>
<td>The zero-based indexes of the affected pages after the change.</td>
</tr>
<tr>
<td>OldRotations</td>
<td>The rotation of each affected page before the change.</td>
</tr>
<tr>
<td>NewRotations</td>
<td>The rotation of each affected page after the change.</td>
</tr>
<tr>
<td>IsUndo</td>
<td>True when the change was made by an undo.</td>
</tr>
<tr>
<td>IsRedo</td>
<td>True when the change was made by a redo.</td>
</tr>
</table>

Use `OldPageIndexes` and `NewPageIndexes` together to compare page positions before and after the change.

## Operation types

The [PageOrganizerOperationType](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerOperationType.html) enumeration identifies the operation in `OperationType`.

<table>
<tr>
<th>Value</th>
<th>Change</th>
</tr>
<tr>
<td>Rotate</td>
<td>Pages were rotated.</td>
</tr>
<tr>
<td>Insert</td>
<td>Blank pages were inserted.</td>
</tr>
<tr>
<td>Delete</td>
<td>Pages were removed.</td>
</tr>
<tr>
<td>Move</td>
<td>Pages were reordered.</td>
</tr>
<tr>
<td>Import</td>
<td>Pages were imported from another PDF.</td>
</tr>
<tr>
<td>Duplicate</td>
<td>Pages were duplicated.</td>
</tr>
</table>

{% tabs %}
{% highlight C# %}
void OnPagesModified(object? sender, PagesModifiedEventArgs e)
{
    System.Diagnostics.Debug.WriteLine($"Operation: {e.OperationType}");
}
{% endhighlight %}
{% endtabs %}

N> The event is raised for each change, including changes made by undo and redo. Use `IsUndo` and `IsRedo` to tell them apart from new edits.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Undo and redo pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-undo-redo)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
- [Save pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-save)
