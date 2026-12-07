---
layout: post
title: Organize Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to organize pages in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer): rearrange, rotate, insert, delete, duplicate, import, extract, and save.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Organize Pages in .NET MAUI PDF Viewer

The Organize Pages view helps users prepare a PDF before they share it. Users can rearrange, rotate, insert, delete, and duplicate pages, import and extract pages, and undo page changes, without leaving the viewer.

## Open and close the Organize Pages view

On desktop, select the **Organize Pages** icon in the vertical toolbar. On mobile, select **Organize Pages** from the **More options** menu. The view opens over the document and shows a thumbnail for every page.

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

## Supported actions

The Organize Pages view supports the following actions:

* **Rearrange pages**: Drag page thumbnails to change the page order. See Edit pages.
* **Rotate pages**: Turn the selected pages a quarter turn left or right. See Edit pages.
* **Insert blank pages**: Insert a blank page before or after a page. See Edit pages.
* **Delete pages**: Remove the selected pages or a single page. See Edit pages.
* **Duplicate pages**: Copy the selected pages. Each copy is inserted directly after its original. See Edit pages.
* **Import pages**: Merge pages from another PDF file into the document. See Import and extract pages.
* **Extract pages**: Create a new PDF from the selected pages. The document is not changed. See Import and extract pages.
* **Select all pages**: Select every page, so that a bulk action applies to the whole document. See Edit pages.
* **Undo and redo**: Revert or reapply page changes. See Undo and redo pages.

After you complete the changes, select **Save** to apply them to the open document, or **Save As** to generate a new PDF that contains the updated page order. See Save pages.

## See Also

- Edit pages
- Import and extract pages
- Undo and redo pages
- Save pages
- Organize Pages events
- [Toolbar](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar)
- [Toolbar Customization](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar-customization)
