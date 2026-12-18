---
layout: post
title: Organize Pages API in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to open and close the Organize Pages view, configure its operations, and read the page selection in code in the Syncfusion® .NET MAUI PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Organize Pages API in .NET MAUI PDF Viewer

Use code when your app needs to control the Organize Pages view itself: open or close it, turn operations on or off, read the selected pages, or run a page operation without the user interface. Every operation has a method on the [PageOrganizer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) class, and each method is described on its own topic page.

## Open and close the view

Set the [IsPageOrganizerVisible](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.SfPdfViewer.html#Syncfusion_Maui_PdfViewer_SfPdfViewer_IsPageOrganizerVisible) property of the viewer to open or close the view. The property supports two-way binding, so it can be bound to a view model property.

{% tabs %}
{% highlight C# %}
void OpenOrganizePages()
{
    PdfViewer.IsPageOrganizerVisible = true;
}

void CloseOrganizePages()
{
    PdfViewer.IsPageOrganizerVisible = false;
}
{% endhighlight %}
{% endtabs %}

N> The view opens only after a document is loaded. If `IsPageOrganizerVisible` is set to `true` before a document is loaded, the property is reset to `false`.

N> If you close the view with unsaved changes, the viewer asks the user to confirm before the changes are discarded.

## Read the page selection

To read the selected pages, call [GetSelectedPageIndexes](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). It returns the zero-based indexes of the selected pages in ascending order, or an empty array when no page is selected.

{% tabs %}
{% highlight C# %}
void ShowSelectedPages()
{
    int[] selectedPages = PdfViewer.PageOrganizer.GetSelectedPageIndexes();
    System.Diagnostics.Debug.WriteLine($"Selected pages: {string.Join(", ", selectedPages)}");
}
{% endhighlight %}
{% endtabs %}

## Run page operations in code

The following methods run each operation without the user interface. Each method takes zero-based page indexes, and each one is described in full on its topic page.

<table>
<tr>
<th>Method</th>
<th>What it does</th>
<th>Topic</th>
</tr>
<tr>
<td>MovePagesAsync</td>
<td>Moves pages to a target index.</td>
<td>Reorder pages</td>
</tr>
<tr>
<td>RotatePagesAsync</td>
<td>Sets pages to an exact rotation.</td>
<td>Rotate pages</td>
</tr>
<tr>
<td>InsertBlankPagesAsync</td>
<td>Inserts one or more blank pages.</td>
<td>Insert blank pages</td>
</tr>
<tr>
<td>DuplicatePagesAsync</td>
<td>Copies pages, placing each copy after its original.</td>
<td>Duplicate pages</td>
</tr>
<tr>
<td>DeletePagesAsync</td>
<td>Removes pages. The document must keep at least one page.</td>
<td>Remove pages</td>
</tr>
<tr>
<td>InsertPagesAsync</td>
<td>Inserts the pages of another PDF.</td>
<td>Import pages</td>
</tr>
<tr>
<td>ExtractPagesAsStreamAsync</td>
<td>Returns the selected pages as a new PDF stream.</td>
<td>Extract pages</td>
</tr>
<tr>
<td>UndoAsync and RedoAsync</td>
<td>Reverse or reapply the last page change.</td>
<td>Undo and redo pages</td>
</tr>
<tr>
<td>SaveAsAsync</td>
<td>Generates the organized PDF and raises SaveAsRequested.</td>
<td>Save pages</td>
</tr>
</table>

## Configure the operations

The [PageOrganizerSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) property of the viewer controls which operations are available. Every operation is enabled by default. Set a property to `false` to disable the matching operation.

{% tabs %}
{% highlight C# %}
void ConfigureOrganizeOperations()
{
    PdfViewer.PageOrganizerSettings.CanDelete = false;
    PdfViewer.PageOrganizerSettings.CanRotate = true;
    PdfViewer.PageOrganizerSettings.CanExtractPages = false;
}
{% endhighlight %}
{% endtabs %}

The Organize Pages toolbar topic lists every property and explains how the disabled buttons look in the view.

## Events

The view raises events for page changes and save requests. Use the [PagesModified](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) event to respond to each change, and the SaveAsRequested event to receive the organized PDF. See Organize Pages events and Save pages.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Organize Pages toolbar](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-toolbar)
- [Organize Pages events](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events)
- [Organize Pages in mobile view](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-mobile-view)
