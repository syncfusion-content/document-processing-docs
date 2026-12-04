---
layout: post
title: Annotation Appearance Rendering in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to display existing PDF annotations from their stored appearance streams, so that they keep the look defined in the document, using the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Annotation Appearance Rendering in .NET MAUI PDF Viewer

Each annotation in a PDF file can store an appearance stream, which is the drawing that the application that created the annotation saved in the file. By default, the PDF Viewer draws existing annotations from their properties, which can make them look different from the original. Annotation appearance rendering tells the viewer to draw supported annotations from the stored appearance stream, so they match the document as it was created.

N> Annotation appearance rendering is available on Android, iOS, macOS (Mac Catalyst), and Windows.

## Benefits

* Existing annotations, such as stamps, shapes, ink, and free text, keep the design that is stored in the document.
* Annotations created by other tools are shown as the tool drew them, instead of being redrawn from the properties that the viewer reads.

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

## API reference

| Class | Property | Type | Default value |
|---|---|---|---|
| [AnnotationSettings](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.AnnotationSettings.html) | [RenderAnnotationAppearance](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.AnnotationSettings.html#Syncfusion_Maui_PdfViewer_AnnotationSettings_RenderAnnotationAppearance) | `bool` | `false` |

**Summary:** Gets or sets a value indicating whether annotation appearance streams are rendered for all supported annotation types.

**Remarks:** When the value is `true`, the PDF Viewer renders annotations using their appearance streams for all supported annotation types, preserving the visual representation defined in the PDF document. When the value is `false`, annotations are rendered using the default viewer rendering logic instead of their appearance streams. The value is read when a document is loaded. Changing it afterward does not update annotations that are already on the pages. Annotations that are created in the current session are not affected.

{% tabs %}
{% highlight C# %}
PdfViewer.AnnotationSettings.RenderAnnotationAppearance = true;
{% endhighlight %}
{% endtabs %}

## Localization

Annotation appearance rendering does not display any text, so it does not add any localization keys. For the keys that the PDF Viewer uses, see [Localization](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/localization).

## See Also

* [Annotations Overview](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/annotations-overview)
* [Import and Export Annotations](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/import-export-annotations)
* [Add, Remove, and Edit Annotations](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/add-remove-modify-annotations)
* [Stamps](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/stamps)
* [Shapes](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/shapes)
