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

The Organize Pages view helps you prepare a PDF before you share it. It shows every page of the document as a thumbnail, so you can see the whole document at once and change it without leaving the viewer. You can reorder, rotate, insert, remove, and duplicate pages, import pages from another PDF, extract pages into a new PDF, and undo or redo your changes. When the pages are ready, save the result to the open document or as a new PDF.

![Organize Pages in .NET MAUI PDF Viewer](Images/Organize-Pages/organize-pdf-pages-maui-demo.gif)

## Open the Organize Pages view

Load a document first, so that the view has pages to show.

On desktop, select the **Organize Pages** icon in the vertical toolbar. On mobile, select **Organize Pages** from the **More options** menu. The view opens over the document and shows a thumbnail for every page.

To open the view in code, set `IsPageOrganizerVisible` to `true`. See Programmatic support for Organize Pages.

## Parts of the view

On desktop, the Organize Pages view has the following parts:

* **Header**: the title of the view and a close button.
* **Toolbar**: the buttons for the page operations, **Select All**, **Undo**, **Redo**, **Rotate left**, **Rotate right**, **Duplicate**, and **Delete**. **Import Document** and **Extract Pages** are custom buttons that your app adds, as described on their pages.
* **Thumbnail grid**: one card for each page. Each card has a selection checkbox, and the page actions appear when you point to the card.
* **Footer**: the number of selected pages, or the total page count when no page is selected, and the **Save** button. **Save As** is a custom button that your app adds to the footer.

On mobile, the view has a top bar with the selection checkbox, **Undo**, **Redo**, a **More options** menu, and the custom **Extract Pages** and **Import Document** buttons that your app adds, and a bottom bar with the **Rotate left**, **Rotate right**, **Duplicate**, and **Delete** buttons. Tap a thumbnail's checkbox to select the page.

![Organize Pages view on a mobile device](Images/Organize-Pages/mobile-view-pages.png)

## Select pages

Select the pages that you want to change. Tap or click the checkbox on a thumbnail to select that page, or select **Select All** in the toolbar to select every page. The footer shows how many pages are selected, for example "2 of 62 pages selected".

The rotate, duplicate, and delete buttons act on the selected pages. When you drag a page that is part of the selection, every selected page moves together, in page order. To read the selection in code, see Programmatic support for Organize Pages.

## What you can do

The Organize Pages view supports the following actions. Each action has its own topic with steps, notes, and code.

* **Reorder pages**: Drag thumbnails to change the page order. See Reorder pages.
* **Rotate pages**: Turn the selected pages a quarter turn left or right. See Rotate pages.
* **Insert blank pages**: Insert a blank page before or after a page. See Insert blank pages.
* **Duplicate pages**: Copy the selected pages. Each copy appears directly after its original. See Duplicate pages.
* **Remove pages**: Remove the selected pages, or a single page. A document always keeps at least one page. See Remove pages.
* **Import pages**: Add the pages of another PDF file to the document. See Import pages.
* **Extract pages**: Write the selected pages to a new PDF. The document is not changed. See Extract pages.
* **Undo and redo**: Revert or reapply page changes. See Undo and redo pages.

Each of these actions can also be run in code through the PageOrganizer class. See Programmatic support for Organize Pages.

## Save your changes

When you are satisfied with the pages, choose **Save** in the footer to apply the changes to the open document. If your app adds the custom **Save As** button, choosing it generates a new PDF that contains the same changes. The viewer raises the SaveAsRequested event, so your app can decide where the file is stored. See Save pages.

## Turn operations on or off

Every operation is enabled by default. To disable an operation, set its property in PageOrganizerSettings to `false`. See Organize Pages toolbar.

## See Also

- [Organize Pages toolbar](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-toolbar)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
- [Organize Pages events](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events)
- [Organize Pages in mobile view](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-mobile-view)
