---
layout: post
title: Annotation Appearance Rendering in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to show existing PDF annotations from their stored appearance streams in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Annotation Appearance Rendering in .NET MAUI PDF Viewer

Appearance-based annotation rendering enables the .NET MAUI PDF Viewer to display the annotations of a loaded PDF with the appearance that is already stored in the document. Instead of rebuilding each annotation from its properties, the viewer draws the stored appearance, so every annotation is shown the way its author created it. Enable this behavior by setting the [RenderAnnotationAppearance](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.AnnotationSettings.html#Syncfusion_Maui_PdfViewer_AnnotationSettings_RenderAnnotationAppearance) property of the [AnnotationSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.AnnotationSettings.html) to `true`.

## Why appearance rendering is required

A PDF annotation can optionally include a custom appearance. This appearance holds the pre-rendered graphics of the annotation, such as a stamp with a company logo, a highlight drawn with a specific transparency, or a free text annotation whose text was drawn with an embedded font.

When a viewer ignores the stored appearance, it rebuilds the annotation from its basic properties. The custom graphics are then lost, the styling differs from the original document, and the annotation can look different across viewers and platforms. Appearance rendering keeps the original look of these annotations in the .NET MAUI PDF Viewer.

## Custom appearance (AP) entry

The custom appearance of an annotation is stored in the `/AP` entry of the PDF annotation. An annotation that carries this entry contains graphics that are defined only inside the appearance. For example, a stamp annotation may embed a company logo, a border, and a signature line that are not described by any annotation property.

When `RenderAnnotationAppearance` is `true`, the viewer displays that custom appearance, so the annotation is shown with the logo, border, and signature line as they were authored. When it is `false`, which is the default, the viewer draws the annotation from its properties.

## Default rendering behavior

Appearance rendering is off by default. The [RenderAnnotationAppearance](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.AnnotationSettings.html#Syncfusion_Maui_PdfViewer_AnnotationSettings_RenderAnnotationAppearance) property defaults to `false`. When it is `false`, the PDF Viewer draws every existing annotation from its properties, as it does for annotations created in the viewer.

## Enable appearance rendering

Set the [RenderAnnotationAppearance](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.AnnotationSettings.html#Syncfusion_Maui_PdfViewer_AnnotationSettings_RenderAnnotationAppearance) property of the [AnnotationSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.AnnotationSettings.html) to `true`. Set the property before you load the document, because the viewer reads it when the document loads.

{% tabs %}
{% highlight C# hl_lines="2 3" %}
// Draw existing annotations from their appearance streams.
PdfViewer.AnnotationSettings.RenderAnnotationAppearance = true;

PdfViewer.LoadDocument(pdfDocumentStream);
{% endhighlight %}
{% endtabs %}

![Circle annotation with appearance rendering in .NET MAUI PDF Viewer](Images/Annotations/circle-annotation-with-custom-appearance.png)

To return to the default behavior, set the property to `false` before you load the document.

N> Changing `RenderAnnotationAppearance` after a document is loaded does not update the annotations that are already on the pages. The new value applies the next time a document is loaded.

## Supported annotation types

When the feature is enabled, the PDF Viewer uses the stored appearance for annotations that come from the loaded document, for the following types.

| Annotation type | Appearance rendering |
|---|---|
| Square and rectangle | Supported |
| Circle and ellipse | Supported |
| Line and arrow | Supported |
| Polyline | Supported when the annotation has a name stored in the PDF |
| Polygon | Supported when the annotation has a name stored in the PDF |
| Ink | Supported |
| Stamp | Supported, for icon stamps and vector stamps |
| Free text | Supported |
| Text markup (highlight, underline, strikeout, and squiggly) | Not affected. The viewer draws these annotations from their properties. |
| Sticky note | Not affected. The viewer draws these annotations from their properties. |

## Usage notes

* The feature applies only to annotations that are in the loaded document. Annotations that you add in the viewer, or with the [Annotations](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.SfPdfViewer.html) collection, are drawn from their properties.
* Stamp annotations keep their stored appearance when you move, resize, or change them.
* For shape, ink, and free text annotations, resizing the annotation or changing one of its properties, such as its color or border, replaces the stored appearance with the viewer's drawing.

For the steps to change an annotation after it is added, see [Add, Remove, and Edit Annotations](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/add-remove-modify-annotations).

## See Also

* [Annotations Overview](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/annotations-overview)
* [Import and Export Annotations](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/import-export-annotations)
* [Add, Remove, and Edit Annotations](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/add-remove-modify-annotations)
* [Stamps](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/stamps)
* [Shapes](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/shapes)
