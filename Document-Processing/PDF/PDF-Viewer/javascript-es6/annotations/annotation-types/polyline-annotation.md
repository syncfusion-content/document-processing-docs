---
layout: post
title: Polyline Annotation in TypeScript PDF Viewer | Syncfusion
description: Enable, add, customize, and manage Polyline annotations in the TypeScript PDF Viewer to draw multiple connected lines on a PDF page.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Polyline Annotation in TypeScript PDF Viewer

Polyline annotations are similar to line annotations, except you can draw multiple connected lines on a PDF document. Instead of only a start and end point, a polyline uses a path of points (`vertexPoints`).

Polyline annotations can have start and end line ending styles (`Open`, `Closed`, `Round`, `Square`, `Diamond`). They primarily use a stroke color, and can also have a fill color that affects closed line ending styles. The stroke or border style can be set to solid or dashed, which also affects the line endings.

![Polyline annotation overview](../annotation-images/polyline-annotation.png)

## Enable Polyline Annotation in the Viewer

To enable Polyline annotations, inject the following modules into the TypeScript PDF Viewer:

- [**Annotation**](https://ej2.syncfusion.com/documentation/api/pdfviewer/index-default#annotation)
- [**Toolbar**](https://ej2.syncfusion.com/documentation/api/pdfviewer/index-default#toolbar)

{% tabs %}
{% highlight html tabtitle="index.html" %}
<div id="container">

  <div style="margin-bottom: 12px; display: flex; gap: 10px; flex-wrap: wrap;">
    <button id="TogglePolyLine">Toggle PolyLine</button>
    <button id="AddPolyLine">Add Annotation</button>
    <button id="EditPolyLine">Edit Added Annotation</button>
    <button id="DeleteAnnotation">Delete Annotation</button>
  </div>

  <div id="PdfViewer" style="height:640px;width:100%;"></div>

</div>
{% endhighlight %}
{% highlight ts tabtitle="index.ts" %}
import {
  PdfViewer,
  Toolbar,
  Magnification,
  Navigation,
  Annotation,
  LinkAnnotation,
  ThumbnailView,
  BookmarkView,
  TextSelection,
  TextSearch,
  FormFields,
  FormDesigner,
  PageOrganizer
} from '@syncfusion/ej2-pdfviewer';

// Inject required modules
PdfViewer.Inject(
  Toolbar,
  Magnification,
  Navigation,
  Annotation,
  LinkAnnotation,
  ThumbnailView,
  BookmarkView,
  TextSelection,
  TextSearch,
  FormFields,
  FormDesigner,
  PageOrganizer
);

// Create the PDF Viewer
const pdfviewer: PdfViewer = new PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/31.2.2/dist/ej2-pdfviewer-lib',
  isAnnotationToolbarOpen: true,
  isCommandPanelOpen: true
});

pdfviewer.appendTo('#PdfViewer');
{% endhighlight %}
{% endtabs %}

## Add Polyline Annotation

### Add Polyline Annotation Using the Toolbar

1. Open the **Annotation Toolbar**.
2. Select **Shapes** → **Polyline**.
3. Click multiple points on the page to draw connected line segments.
4. Right-click or double-click to finish drawing the polyline.
5. Press the **Escape** key while drawing to cancel the polyline annotation.

N> When in Pan mode, selecting a shape tool automatically switches the viewer to selection mode for interaction.

### Enable Polyline Mode

Switch the viewer into Polyline mode using `setAnnotationMode('Polyline')`.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
document.getElementById('TogglePolyLine')?.addEventListener('click', () => {
  pdfviewer.annotation.setAnnotationMode('Polyline');
});
{% endhighlight %}
{% endtabs %}

#### Exit Polyline Mode

Switch back to normal mode using `setAnnotationMode('None')`:

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
pdfviewer.annotation.setAnnotationMode('None');
{% endhighlight %}
{% endtabs %}

### Add Polyline Programmatically

Use the [`addAnnotation`](https://ej2.syncfusion.com/documentation/api/pdfviewer/index-default#addannotation) API to draw a polyline by specifying `vertexPoints` along with appearance properties.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
document.getElementById('AddPolyLine')?.addEventListener('click', () => {
  pdfviewer.annotation.addAnnotation('Polyline', {
    pageNumber: 1,
    vertexPoints: [
      { x: 100, y: 100 },
      { x: 200, y: 150 },
      { x: 300, y: 100 }
    ],
    strokeColor: '#FF0000',
    thickness: 2,
    opacity: 1,
    author: 'Guest',
    subject: 'Polyline Annotation'
  } as any);
});
{% endhighlight %}
{% endtabs %}

## Customize Polyline Appearance

You can customize the appearance of a polyline annotation:

- **Stroke color and thickness**: Sets the color and width of the connected lines.
- **Fill color**: Applies only to closed line ending styles (`Closed`, `Round`, `Square`, `Diamond`).
- **Border style**: Switch between **Solid** and **Dashed** stroke styles. Changing the border style also affects the line endings.
- **Line ending styles**: Configure start and end styles using `Open`, `Closed`, `Round`, `Square`, or `Diamond`.

![Polyline appearance](../annotation-images/polyline-annotation-properties.png)

## Manage Polyline (Edit, Move, Resize, Delete)

### Edit Polyline

#### Edit Polyline (UI)

- Select a Polyline to view its vertex and resize handles.
- Drag any vertex handle to adjust the path, or drag the line to move it.
- Edit **stroke color**, **fill color** (for closed line endings), **thickness**, **opacity**, **border style**, and **line ending styles** using the annotation toolbar.

![Edit polyline](../annotation-images/edit-polyline-annotation.png)

#### Edit Polyline Programmatically

Modify an existing Polyline programmatically using `editAnnotation()`.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
document.getElementById('EditPolyLine')?.addEventListener('click', () => {
  const collection = (pdfviewer as any).annotationCollection;

  if (!collection || collection.length === 0) {
    return;
  }

  const polyline = collection.find(
    (annotation: any) => annotation.subject === 'Polyline Annotation'
  );

  if (polyline) {
    polyline.strokeColor = '#0000FF';
    polyline.thickness = 5;
    polyline.opacity = 0.5;
    polyline.subject = 'Edited Polyline';
    polyline.vertexPoints = [
      { x: 100, y: 100 },
      { x: 250, y: 200 },
      { x: 400, y: 120 }
    ];
    pdfviewer.annotation.editAnnotation(polyline);
  }
});
{% endhighlight %}
{% endtabs %}

### Delete Polyline

Delete an existing Polyline programmatically using `deleteAnnotationById()`:

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
document.getElementById('DeleteAnnotation')?.addEventListener('click', () => {
  const collection = (pdfviewer as any).annotationCollection;

  if (collection && collection.length > 0) {
    const annotation = collection[collection.length - 1];
    pdfviewer.annotation.deleteAnnotationById(annotation.annotationId);
  }
});
{% endhighlight %}
{% endtabs %}

See [**Delete Annotation**](../delete-annotation) for full deletion workflows through the UI and API.

### Comments

Use the [**Comments panel**](../comments) to add, view, and reply to threaded discussions linked to polyline annotations.

## Handle Polyline Events

The PDF Viewer provides annotation life-cycle events that notify when Polyline annotations are added, modified, selected, or removed. For the full list of available events, see [**Annotation Events**](../annotation-event).

## Export and Import

The PDF Viewer supports exporting and importing annotations. For details on supported formats and workflows, see [**Export and Import annotations**](../export-import/export-annotation).

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/typescript-pdf-viewer-examples/tree/master/Annotations/Annotation%20Types/Polyline%20Annotation)

## See Also

- [Polygon Annotation](./polygon-annotation)
- [Annotation Toolbar](../../toolbar-customization/annotation-toolbar)
- [Comments Panel](../comments)
- [Annotation Events](../annotation-event)
- [Export and Import annotations](../export-import/export-annotation)
- [Delete Annotations](../delete-annotation)
