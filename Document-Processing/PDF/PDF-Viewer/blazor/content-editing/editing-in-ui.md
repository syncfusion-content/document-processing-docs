---
layout: post
title: Edit Text and Images in the Blazor PDF Viewer UI | Syncfusion
description: Learn how to edit, move, resize, style, reorder, delete, and add text and images by using the content editor toolbar in the Blazor PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
---

# Edit Text and Images in the Blazor PDF Viewer UI

The Blazor PDF Viewer lets you edit the existing text and images of a PDF document and add new text and images. You can do this in the viewer interface, without writing code. This page explains how to use the content editor toolbar and direct interaction with the page for these tasks.

Content editing is available only in the editing mode. When the mode opens, the content editor toolbar appears.

![Content editor toolbar in the Blazor PDF Viewer](../images/content-editing-toolbar.png)

## Open the editing mode

Select the content editing tool in the primary toolbar. To open the mode from code, see [Enter editing mode](./overview#enter-editing-mode).

![Content editing tool in the primary toolbar](../images/content-editing-primary-toolbar.png)

## Move and resize content

In the editing mode, click a text block or an image to select it.

* Drag the selected item to a new position on the page.
* Drag a handle of the selection border to resize it.

![Moving and resizing text and images](../images/content-editing-move-resize.png)

## Edit text

Double-click a text block to edit its text. Select the text and use the toolbar to change these properties:

* Font family
* Font size
* Bold, italic, and strikethrough
* Text alignment
* Font color

![Editing text and its properties](../images/content-editing-text-properties.png)

## Load custom fonts

The font family dropdown has an option to load a font from a TTF file. The font is then available for text editing. To load fonts in code, use the `CustomFonts` property. See [How to load custom fonts](../faqs/how-to-load-custom-font-pdfium).

![Loading a custom font from the font family dropdown](../images/content-editing-custom-font.png)

## Change the stacking order

When text blocks overlap, select one and use the toolbar to bring it forward or send it backward.

![Bring forward and send backward tools](../images/content-editing-reorder.png)

## Add text and images

1. Select the add text tool or the add image tool in the content editor toolbar.
2. Click the place on the page where the content should appear.
3. For text, type the text. For an image, choose the image file.

![Adding text and images with the toolbar](../images/content-editing-add-content.png)

## Delete text and images

Select a text block or an image and select the delete tool in the content editor toolbar.

![Delete tool in the content editor toolbar](../images/content-editing-delete.png)

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/blazor-pdf-viewer-examples/tree/master/Edit%20Text%20and%20Images).
