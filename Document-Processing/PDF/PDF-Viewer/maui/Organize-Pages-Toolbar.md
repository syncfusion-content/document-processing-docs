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

The Organize Pages view has its own toolbars, separate from the main viewer toolbar. You can turn an operation on or off for the whole view with the [PageOrganizerSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) class. To hide or reorder individual buttons, use the toolbar APIs described in Toolbar Customization.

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

N> A disabled operation keeps its button in the toolbar, but the button cannot be used. To remove the button from the toolbar, hide it instead, as described in Toolbar Customization.

## Organize Pages toolbars

The Organize Pages view uses different toolbars on desktop and mobile. Each toolbar has a name that you use with `GetByName`.

<table>
<tr>
<th>Toolbar</th>
<th>Platform</th>
<th>Items</th>
</tr>
<tr>
<td>PageOrganizerCommandToolbar</td>
<td>Desktop</td>
<td>Select All, Undo, Redo, Rotate Left, Rotate Right, Duplicate, and Delete.</td>
</tr>
<tr>
<td>PageOrganizerFooterToolbar</td>
<td>Desktop</td>
<td>Page count and Save.</td>
</tr>
<tr>
<td>PageOrganizerMobileCommandToolbar</td>
<td>Android and iOS</td>
<td>Select All, Undo, Redo, and More options.</td>
</tr>
<tr>
<td>PageOrganizerMobileOperationsToolbar</td>
<td>Android and iOS</td>
<td>Rotate Left, Rotate Right, Duplicate, and Delete for the selected pages.</td>
</tr>
</table>

For the item names you can hide or reorder, see [Toolbar item names](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar#organize-pages-toolbar-item-names). For the code that hides an item, see [Toolbar Customization](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar-customization).

## See Also

- Organize Pages in .NET MAUI PDF Viewer
- Programmatic support for Organize Pages
- Organize Pages in mobile view
- [Toolbar Customization](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar-customization)
