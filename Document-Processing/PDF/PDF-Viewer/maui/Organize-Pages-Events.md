---
layout: post
title: Organize Pages Events in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to respond to page changes, undo, and redo operations with the PagesModified event in the Organize Pages view of the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Organize Pages Events in .NET MAUI PDF Viewer

The [PagesModified](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_PagesModified) event tells your app when the page order, rotation, or content changes in the Organize Pages view. Use it to update your own UI, track changes, or log the operations that users perform. The event is raised for page changes, undo, and redo.

N> Organize Pages is available on Android, iOS, macOS (Mac Catalyst), and Windows.

## Respond to page changes

Subscribe to the `PagesModified` event on the [PageOrganizer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) instance. The handler receives a [PagesModifiedEventArgs](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PagesModifiedEventArgs.html) object that describes the change.

{% tabs %}
{% highlight C# hl_lines="1 3 5" %}
PdfViewer.PageOrganizer.PagesModified += OnPagesModified;

private void OnPagesModified(object? sender, PagesModifiedEventArgs e)
{
    if (e.OperationType == PageOrganizerOperationType.Rotate)
    {
        // Handle page rotation.
    }
}
{% endhighlight %}
{% endtabs %}

N> The event is not raised when an operation does not change the document, for example when pages are already in the requested position or rotation.

## PagesModifiedEventArgs members

The following table lists the members of the `PagesModifiedEventArgs` class.

<table>
<tr>
<th>Member</th>
<th>Type</th>
<th>Description</th>
</tr>
<tr>
<td>OperationType</td>
<td>PageOrganizerOperationType</td>
<td>The operation that modified the document.</td>
</tr>
<tr>
<td>OldPageIndexes</td>
<td>IReadOnlyList&lt;int&gt;</td>
<td>The zero-based page indexes before the operation was applied.</td>
</tr>
<tr>
<td>NewPageIndexes</td>
<td>IReadOnlyList&lt;int&gt;</td>
<td>The zero-based page indexes after the operation was applied.</td>
</tr>
<tr>
<td>OldRotations</td>
<td>IReadOnlyList&lt;PageRotation&gt;</td>
<td>The rotation of the affected pages before the operation was applied.</td>
</tr>
<tr>
<td>NewRotations</td>
<td>IReadOnlyList&lt;PageRotation&gt;</td>
<td>The rotation of the affected pages after the operation was applied.</td>
</tr>
<tr>
<td>IsUndo</td>
<td>bool</td>
<td><code>true</code> when the change was produced by an undo.</td>
</tr>
<tr>
<td>IsRedo</td>
<td>bool</td>
<td><code>true</code> when the change was produced by a redo.</td>
</tr>
</table>

Use `OldPageIndexes` and `NewPageIndexes` together to compare page positions before and after the change.

{% tabs %}
{% highlight C# hl_lines="3 4" %}
private void OnPagesModified(object? sender, PagesModifiedEventArgs e)
{
    IReadOnlyList<int> previousIndexes = e.OldPageIndexes;
    IReadOnlyList<int> updatedIndexes = e.NewPageIndexes;
}
{% endhighlight %}
{% endtabs %}

## PageOrganizerOperationType values

The [PageOrganizerOperationType](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerOperationType.html) enumeration identifies the operation in `OperationType`.

<table>
<tr>
<th>Value</th>
<th>Operation</th>
</tr>
<tr>
<td>Rotate</td>
<td>Rotating pages.</td>
</tr>
<tr>
<td>Insert</td>
<td>Inserting blank pages.</td>
</tr>
<tr>
<td>Delete</td>
<td>Deleting pages.</td>
</tr>
<tr>
<td>Move</td>
<td>Rearranging pages.</td>
</tr>
<tr>
<td>Import</td>
<td>Importing pages from another PDF.</td>
</tr>
<tr>
<td>Duplicate</td>
<td>Duplicating pages.</td>
</tr>
</table>

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Edit pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit)
- [Undo and redo pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-undo-redo)
- [Save pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-save)
