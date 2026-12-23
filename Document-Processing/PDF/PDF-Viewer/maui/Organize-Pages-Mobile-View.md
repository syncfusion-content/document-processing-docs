---
layout: post
title: Organize Pages in Mobile .NET MAUI PDF Viewer | Syncfusion
description: Learn how to organize pages on Android and iOS, using page actions and mobile toolbars, in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Organize Pages in Mobile .NET MAUI PDF Viewer

On Android and iOS, the Organize Pages view is designed for touch. You select pages with a checkbox, press and hold a thumbnail to open its page actions, and use the toolbars at the top and bottom of the view. The operations are the same as on desktop, and each one is described on its own topic page.

![Organize Pages view on a mobile device](Images/Organize-Pages/mobile-view-pages.png)

## Open the view on mobile

Load a document, open the **More options** menu, and select **Organize Pages**. The view shows one thumbnail for every page.

## Toolbars

The top bar contains a selection checkbox for all pages, **Undo**, **Redo**, and the **More options** menu. The **Extract Pages** and **Import Document** buttons in the sample are custom buttons that your app adds to the top bar. See Extract pages and Import pages.

The bottom bar contains the **Rotate left**, **Rotate right**, **Duplicate**, and **Delete** buttons.

## Select pages

Tap the checkbox on a page's thumbnail to select or clear that page. The selected thumbnails show a check mark, and the checkbox in the top bar shows whether all pages are selected. Select the checkbox in the top bar to select every page.

![Selected pages in the Organize Pages view on mobile](Images/Organize-Pages/mobile-view-select.png)

The footer shows how many pages are selected.

## Page actions

Press and hold a page thumbnail to open its actions:

* **Insert before** and **Insert after**: add a blank page on either side of the page. See Insert blank pages.
* **Rotate left** and **Rotate right**: turn the page a quarter turn. See Rotate pages.
* **Duplicate page**: add a copy directly after the page. See Duplicate pages.
* **Delete page**: remove the page. See Remove pages.

## Reorder pages

To move a page, press and hold its thumbnail on iOS, then drag it to the new position. On Android, drag the thumbnail to the new position. See Reorder pages.

## Save on mobile

Open the **More options** menu and select **Save** to apply the changes to the open document. See Save pages.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Organize Pages toolbar](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-toolbar)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
- [Organize Pages events](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events)
