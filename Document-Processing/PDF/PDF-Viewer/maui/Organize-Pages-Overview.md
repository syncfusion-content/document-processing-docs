---
layout: post
title: Organize Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to rearrange, rotate, insert, delete, duplicate, import, extract, and save pages using the Organize Pages view in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Organize Pages in .NET MAUI PDF Viewer

The Organize Pages view helps users prepare a PDF before they share it. Users can rearrange, rotate, insert, delete, and duplicate pages, import pages from another PDF, extract selected pages into a new PDF, and save the result without leaving the viewer. Every action is also available in code through the [PageOrganizer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) class.

N> Organize Pages is available on Android, iOS, macOS (Mac Catalyst), and Windows. The desktop layout is used on Windows and macOS, and the mobile layout is used on Android and iOS.

## Open and close the Organize Pages view

On desktop, select the **Organize Pages** icon in the vertical toolbar. On mobile, select **Organize Pages** from the **More options** menu. The view opens over the document and shows a thumbnail for every page.

![Organize Pages view on desktop](Images/organize-pages-desktop.png)

![Organize Pages view on mobile](Images/organize-pages-mobile.png)

To open or close the view in code, set the [IsPageOrganizerVisible](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.SfPdfViewer.html#Syncfusion_Maui_PdfViewer_SfPdfViewer_IsPageOrganizerVisible) property. The property supports two-way binding, so it can be bound to a view model property.

{% tabs %}
{% highlight C# %}
// Open the Organize Pages view.
PdfViewer.IsPageOrganizerVisible = true;

// Close the Organize Pages view.
PdfViewer.IsPageOrganizerVisible = false;
{% endhighlight %}
{% endtabs %}

N> The view opens only after a document is loaded. If `IsPageOrganizerVisible` is set to `true` before a document is loaded, the property is reset to `false`.

N> If you close the view with unsaved changes, the viewer asks you to confirm before the changes are discarded.

## Select pages

Select a page by tapping its thumbnail, or select **Select All** in the toolbar to select every page. Rotate, duplicate, and delete act on the selected pages.

To read the current selection in code, call [GetSelectedPageIndexes](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). It returns the zero-based indexes of the selected pages in ascending order, or an empty array when no page is selected.

{% tabs %}
{% highlight C# %}
int[] selectedPages = PdfViewer.PageOrganizer.GetSelectedPageIndexes();
{% endhighlight %}
{% endtabs %}

## Page operations at a glance

The following table lists each operation, how to start it, and the topic that describes it in detail.

<table>
<tr>
<th>Operation</th>
<th>How to start it</th>
<th>Topic</th>
</tr>
<tr>
<td>Rearrange pages</td>
<td>Drag a page thumbnail to a new position. On mobile, press and hold the thumbnail first.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit">Edit pages</a></td>
</tr>
<tr>
<td>Rotate pages</td>
<td>Select pages, then choose <b>Rotate Left</b> or <b>Rotate Right</b>.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit">Edit pages</a></td>
</tr>
<tr>
<td>Insert blank pages</td>
<td>Choose <b>Insert before</b> or <b>Insert after</b> on a page.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit">Edit pages</a></td>
</tr>
<tr>
<td>Duplicate pages</td>
<td>Select pages, then choose <b>Duplicate</b>.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit">Edit pages</a></td>
</tr>
<tr>
<td>Delete pages</td>
<td>Select pages, then choose <b>Delete</b>.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit">Edit pages</a></td>
</tr>
<tr>
<td>Import pages</td>
<td>Choose <b>Import</b> and select a PDF file.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-import-extract">Import and extract pages</a></td>
</tr>
<tr>
<td>Extract pages</td>
<td>Select pages, then choose <b>Extract</b>.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-import-extract">Import and extract pages</a></td>
</tr>
<tr>
<td>Undo and redo</td>
<td>Choose <b>Undo</b> or <b>Redo</b>.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-undo-redo">Undo and redo</a></td>
</tr>
<tr>
<td>Save and Save As</td>
<td>Choose <b>Save</b> to apply the changes to the open document, or <b>Save As</b> to generate a new PDF.</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-save">Save pages</a></td>
</tr>
</table>

## Enable or disable operations

The [PageOrganizerSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) class controls which operations are available. All operations are enabled by default. Set the property for an operation to `false` to disable it.

<table>
<tr>
<th>Property</th>
<th>Operation</th>
</tr>
<tr>
<td>CanRearrange</td>
<td>Rearranging pages by dragging them.</td>
</tr>
<tr>
<td>CanRotate</td>
<td>Rotating pages.</td>
</tr>
<tr>
<td>CanDelete</td>
<td>Deleting pages.</td>
</tr>
<tr>
<td>CanDuplicate</td>
<td>Duplicating pages.</td>
</tr>
<tr>
<td>CanInsert</td>
<td>Inserting blank pages.</td>
</tr>
<tr>
<td>CanImport</td>
<td>Importing pages from another PDF.</td>
</tr>
<tr>
<td>CanExtractPages</td>
<td>Extracting pages into a new PDF.</td>
</tr>
</table>

{% tabs %}
{% highlight C# %}
PdfViewer.PageOrganizerSettings.CanDelete = false;
PdfViewer.PageOrganizerSettings.CanRotate = true;
PdfViewer.PageOrganizerSettings.CanExtractPages = false;
{% endhighlight %}
{% endtabs %}

N> When an operation is disabled, its button is disabled in the Organize Pages view. Calling the matching method in code throws an `InvalidOperationException`. To hide a button instead of disabling it, see [Toolbar customization](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar-customization).

## API summary

The following members are used by the Organize Pages feature. The last column lists the topic that describes each one.

<table>
<tr>
<th>Member</th>
<th>Type</th>
<th>Topic</th>
</tr>
<tr>
<td>IsPageOrganizerVisible</td>
<td>Property of SfPdfViewer</td>
<td>This topic</td>
</tr>
<tr>
<td>PageOrganizerSettings</td>
<td>Property of SfPdfViewer</td>
<td>This topic</td>
</tr>
<tr>
<td>PageOrganizer</td>
<td>Property of SfPdfViewer</td>
<td>This topic</td>
</tr>
<tr>
<td>GetSelectedPageIndexes</td>
<td>Method of PageOrganizer</td>
<td>This topic</td>
</tr>
<tr>
<td>RotatePagesAsync, DeletePagesAsync, MovePagesAsync, DuplicatePagesAsync, InsertBlankPagesAsync</td>
<td>Methods of PageOrganizer</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit">Edit pages</a></td>
</tr>
<tr>
<td>PageRotation</td>
<td>Enumeration</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit">Edit pages</a></td>
</tr>
<tr>
<td>InsertPagesAsync, ExtractPagesAsStreamAsync</td>
<td>Methods of PageOrganizer</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-import-extract">Import and extract pages</a></td>
</tr>
<tr>
<td>CanUndo, CanRedo, UndoAsync, RedoAsync</td>
<td>Properties and methods of PageOrganizer</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-undo-redo">Undo and redo</a></td>
</tr>
<tr>
<td>SaveAsAsync, SaveAsRequested, PageOrganizerSaveAsEventArgs</td>
<td>Method, event, and event arguments</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-save">Save pages</a></td>
</tr>
<tr>
<td>PagesModified, PagesModifiedEventArgs, PageOrganizerOperationType</td>
<td>Event, event arguments, and enumeration</td>
<td><a href="https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events">Organize Pages events</a></td>
</tr>
</table>

## See Also

- [Edit pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit)
- [Import and extract pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-import-extract)
- [Undo and redo pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-undo-redo)
- [Save pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-save)
- [Organize Pages events](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events)
- [Toolbar](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar)
- [Toolbar Customization](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar-customization)
