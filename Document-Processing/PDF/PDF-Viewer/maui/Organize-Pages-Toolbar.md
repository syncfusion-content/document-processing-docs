---
layout: post
title: Organize Pages Toolbar in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to enable or disable Organize Pages operations and customize its toolbars in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Organize Pages Toolbar in .NET MAUI PDF Viewer

The Organize Pages view has its own toolbar, separate from the main viewer toolbar. It holds the buttons for the page operations, and the footer holds the page count and the save buttons. You can turn an operation on or off for the whole view with the [PageOrganizerSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) class. To hide or reorder individual buttons, use the toolbar APIs described in Toolbar Customization.

## Toolbar buttons

The following table lists the buttons in the Organize Pages view on desktop, where each one appears, and what it does.

<table>
<tr>
<th>Button</th>
<th>Location</th>
<th>Purpose</th>
</tr>
<tr>
<td>Select All</td>
<td>Toolbar</td>
<td>Selects every page, or clears the selection.</td>
</tr>
<tr>
<td>Undo and Redo</td>
<td>Toolbar</td>
<td>Reverts or reapplies the last page change. See Undo and redo pages.</td>
</tr>
<tr>
<tr>
<td>Rotate Left and Rotate Right</td>
<td>Toolbar</td>
<td>Turn the selected pages a quarter turn. See Rotate pages.</td>
</tr>
<tr>
<td>Duplicate</td>
<td>Toolbar</td>
<td>Copies the selected pages. See Duplicate pages.</td>
</tr>
<tr>
<td>Delete</td>
<td>Toolbar</td>
<td>Removes the selected pages. See Remove pages.</td>
</tr>
<tr>

<tr>
<td>Selected page count</td>
<td>Footer</td>
<td>Shows how many pages are selected, or the total page count when none is selected.</td>
</tr>
<tr>
</table>

On each thumbnail, the page actions include **Insert before**, **Insert after**, **Rotate left**, **Rotate right**, **Duplicate page**, and **Delete page**. On Android and iOS, the same actions appear when you press and hold a thumbnail. See Mobile view.

## Enable or disable operations

Every Organize Pages operation is enabled by default. To disable an operation, set the matching property of `PageOrganizerSettings` to `false`. A disabled operation is unavailable in the Organize Pages view, and calling its method in code throws an `InvalidOperationException`.

<table>
<tr>
<th>Property</th>
<th>Operation</th>
</tr>
<tr>
<td>CanRearrange</td>
<td>Reordering pages by dragging them.</td>
</tr>
<tr>
<td>CanRotate</td>
<td>Rotating pages.</td>
</tr>
<tr>
<td>CanDelete</td>
<td>Removing pages.</td>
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
void ConfigureOrganizeOperations()
{
    PdfViewer.PageOrganizerSettings.CanDelete = false;
    PdfViewer.PageOrganizerSettings.CanRotate = true;
    PdfViewer.PageOrganizerSettings.CanExtractPages = false;
}
{% endhighlight %}
{% endtabs %}

N> A disabled operation keeps its button in the toolbar, but the button is unavailable.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
- [Mobile view](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-mobile-view)
- [Toolbar Customization](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar-customization)
