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

The Organize Pages view helps you prepare a PDF before you share it. It shows every page as a thumbnail, so you can reorder, rotate, insert, remove, and duplicate pages, import pages from another PDF, and extract pages into a new PDF. Undo and redo let you step back from a mistake. When the pages are ready, save the result to the open document or as a new PDF.

![Organize Pages in .NET MAUI PDF Viewer](Images/organize-pdf-pages-maui-demo.gif)

## Open the Organize Pages view

Load a document first, because the view opens only after a document is loaded.

On desktop, select the **Organize Pages** icon in the vertical toolbar. On mobile, select **Organize Pages** from the **More options** menu. The view opens over the document and shows one thumbnail for every page.

The view has three parts:

* **Thumbnails**: one card for each page. Each card has a selection checkbox and its own page actions.
* **Command toolbar**: the operations that act on the selected pages, plus **Undo** and **Redo**.
* **Footer**: on desktop, the page count and the **Save** button.

## Select pages

Select pages before you use an operation that acts on the selection. Select a page with its checkbox, or select **Select All** in the toolbar to select every page.

Rotate, duplicate, and remove act on the selected pages. When you drag a page that is part of the selection, every selected page moves together, in page order.

## What you can do

The Organize Pages view supports the following actions. Each action has its own topic with steps and code.

* **Reorder pages**: Drag thumbnails to change the reading order. See Reorder pages.
* **Rotate pages**: Turn the selected pages a quarter turn left or right. See Rotate pages.
* **Insert blank pages**: Add a blank page before or after a page. See Insert blank pages.
* **Duplicate pages**: Copy the selected pages. Each copy is placed directly after its original. See Duplicate pages.
* **Remove pages**: Delete the selected pages or a single page. A document always keeps at least one page. See Remove pages.
* **Import pages**: Add the pages of another PDF file to the document. See Import pages.
* **Extract pages**: Write the selected pages to a new PDF. The document you are organizing is not changed. See Extract pages.
* **Undo and redo**: Step back or forward through the page changes. See Undo and redo pages.

Every action can also be run in code through the [PageOrganizer](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) class. See Programmatic support for Organize Pages.

## Save your changes

Choose **Save** to apply the page changes to the open document. Choose **Save As** to generate a new PDF that contains the same changes. The viewer raises the SaveAsRequested event so that your app decides where the file is stored. See Save pages.

## Turn operations on or off

Every operation is enabled by default. To disable an operation, set the matching property of the [PageOrganizerSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) class to `false`. A disabled operation is unavailable in the view, and calling its method in code throws an `InvalidOperationException`. See Organize Pages toolbar.

## See Also

- Organize Pages toolbar
- Programmatic support for Organize Pages
- Organize Pages events
- Organize Pages in mobile view
