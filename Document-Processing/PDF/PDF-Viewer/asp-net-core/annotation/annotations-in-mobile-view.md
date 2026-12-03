---
layout: post
title: Annotations in Mobile View in ASP.NET Core PDF Viewer | Syncfusion
description: Create, edit, and manage annotations in the ASP.NET Core PDF Viewer when running on mobile devices with the touch-optimized annotation UI.
platform: document-processing
control: PDF Viewer
documentation: ug
appliesto: PDF Viewer SDK, UI Component Suite
---

# Annotations in Mobile View in ASP.NET Core PDF Viewer

Comprehensive guide for adding and managing annotations using the touch-optimized mobile interface. The PDF Viewer provides intuitive annotation tools designed specifically for mobile devices with streamlined workflows and accessible touch gestures.

## Annotation toolbar in mobile view

The annotation toolbar provides access to all annotation tools on mobile devices. Enabling it displays the full range of annotation options in an optimized touch interface.

### Opening the toolbar

1. **Tap the Edit Annotation button** in the main toolbar at the top of the PDF Viewer
2. The annotation toolbar appears below with all available annotation tools
3. Each icon represents a different annotation type

**Step 1:** Tap the Edit Annotation toolbar button to enable annotations

![Alt text](../images/edit-annotation.png)

**Step 2:** Annotation toolbar is now active with all annotation options visible

![Alt text](../images/after-enabling-annotation-toolbar.png)

### Annotation toolbar icons

The toolbar displays icon buttons for quick access to each annotation type. Tap any icon to activate that annotation mode.

## To add sticky notes annotation

Sticky notes provide quick annotation markers with optional comment text.

### Adding sticky notes on mobile

**Step 1:** Tap the sticky note icon to activate sticky note mode

![Alt text](../images/add-sticky-notes.png)

**Step 2:** Tap on the page location to add the sticky note annotation

![Alt text](../images/sticky-notes-in-page.png)

## To add text markup annotation

Text markup annotations highlight, underline, or strikethrough important text content.

**Step 1:** Tap a text markup icon, then select text on the page to mark

![Alt text](../images/select-text.png)

**Step 2:** Text markup annotation is applied to the selected text.

![Alt text](../images/add-text-markup.png)

## To add shape and measure annotations

Shape and measurement annotations provide visual drawing and dimensional analysis tools. They are useful for highlighting regions, measurements, and geometric markups.

**Step 1:** Tap the shape/measure icon to display available shape and measurement types

![Alt text](../images/add-shapes.png)

**Step 2:** Select a measurement type from the toolbar options

![Alt text](../images/open-radius.png)

**Step 3:** Draw the annotation on the PDF page with touch gestures

![Alt text](../images/radius-annotation.png)

## To add the stamp annotation

Stamp annotations display predefined visual marks indicating document status or approval. They communicate document state without requiring text.

**Step 1:** Tap the stamp icon and select the desired stamp type from menu

![Alt text](../images/open-stamp.png)

**Step 2:** Stamp annotation is added to the PDF page

![Alt text](../images/add-revised.png)

## To add signature

Digital signatures provide authentication and approval marks on PDF documents. They are captured through freehand drawing on a dedicated canvas.

**Step 1:** Tap the signature icon to open the signature drawing canvas

![Alt text](../images/add-signature.png)

**Step 2:** Signature annotation is added to the PDF page

![Alt text](../images/adding-signature.png)

## To add ink annotation

Ink annotations allow freehand drawing directly on PDF pages. They capture handwritten notes, sketches, and artistic marks.

**Step 1:** Tap the ink icon tool to activate freehand drawing mode

![Alt text](../images/open-ink.png)

**Step 2:** Ink annotation is added to the PDF page via freehand drawing

![Alt text](../images/ink-annotation.png)

## Change annotation properties

Mobile PDF Viewer provides two approaches for customizing annotation appearance: before creation or after placement.

### Change properties before adding

Customize annotation appearance before placing it on the page:

**Method 1:** Access the property toolbar to customize annotation before adding

![Alt text](../images/open-fillcolor.png)

### Change properties after adding

Modify an annotation after it has been placed on the page:

**Method 2:** Tap annotation to select and modify its properties

![Alt text](../images/change-property.png)

## Delete annotation

Remove unwanted annotations from the PDF page using the delete tool:

**Step 1:** Select annotation and tap the delete icon in the property toolbar

![Alt text](../images/delete-icon.png)

## Open comment panel

The comment panel allows adding notes, discussions, and threaded comments to annotations:

**Step 1:** Tap the comment icon to open the comment panel

![Alt text](../images/open-comment.png)

**Step 2:** Comment panel is now open and ready for text input

![Alt text](../images/comment-panel.png)

## Close the comment panel

Close the comment panel when finished adding notes:

**Step 1:** Tap the close button to hide the comment panel

![Alt text](../images/close-comment-panel.png)

## See also

- [Annotation Overview](../overview)
- [Annotation Types](../annotation/annotation-types/area-annotation)
- [Annotation Toolbar](../toolbar-customization/annotation-toolbar)
- [Create and Modify Annotation](../annotation/create-modify-annotation)
- [Customize Annotation](../annotation/customize-annotation)
- [Resize and Move Annotations](../annotation/resize-move-annotations)
- [Remove Annotation](../annotation/delete-annotation)
- [Annotation Events](../annotation/annotation-event)
- [Annotation API](../annotation/annotations-api)
