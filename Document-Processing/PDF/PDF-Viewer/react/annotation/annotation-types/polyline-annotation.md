---
layout: post
title: Polyline Annotation in React PDF Viewer | Syncfusion
description: Enable, add, customize, and manage Polyline annotations in the React PDF Viewer to draw multiple connected lines on a PDF page.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Polyline Annotation in React PDF Viewer

Polyline annotations are similar to line annotations, except you can draw multiple connected lines on a PDF document. Instead of only a start and end point, a polyline uses a path of points (`vertexPoints`).

Polyline annotations can have start and end line ending styles (`Open`, `Closed`, `Round`, `Square`, `Diamond`). They primarily use a stroke color, and can also have a fill color that affects closed line ending styles. The stroke or border style can be set to solid or dashed, which also affects the line endings.

<!-- Add Polyline annotation overview image here -->
![Polyline annotation overview](<!-- image-path -->)

## Enable Polyline Annotation in the Viewer

To enable Polyline annotations, inject the following modules into the React PDF Viewer:

- [**Annotation**](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#annotation)
- [**Toolbar**](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#toolbar)

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
import * as React from 'react';
import {
  PdfViewerComponent,
  Toolbar,
  Magnification,
  Navigation,
  LinkAnnotation,
  BookmarkView,
  ThumbnailView,
  Print,
  TextSelection,
  TextSearch,
  Annotation,
  FormFields,
  FormDesigner,
  Inject
} from '@syncfusion/ej2-react-pdfviewer';

export default function App() {
  return (
    <PdfViewerComponent
      id="container"
      documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
      resourceUrl="https://cdn.syncfusion.com/ej2/30.1.37/dist/ej2-pdfviewer-lib"
      isAnnotationToolbarOpen={true}
      isCommandPanelOpen={true}
      style={{ height: '700px' }}
    >
      <Inject
        services={[
          Toolbar,
          Magnification,
          Navigation,
          Annotation,
          LinkAnnotation,
          BookmarkView,
          ThumbnailView,
          Print,
          TextSelection,
          TextSearch,
          FormFields,
          FormDesigner
        ]}
      />
    </PdfViewerComponent>
  );
}
{% endraw %}
{% endhighlight %}
{% endtabs %}

## Add Polyline Annotation

### Add Polyline Annotation Using the Toolbar

1. Open the **Annotation Toolbar**.
2. Select **Shapes** → **Polyline**.
3. Click multiple points on the page to draw connected line segments.
4. Right-click or double-click to finish drawing the polyline.
5. Press the **Escape** key while drawing to cancel the polyline annotation.

<!-- Add Shape toolbar image here -->
![Shape toolbar](<!-- image-path -->)

N> When in Pan mode, selecting a shape tool automatically switches the viewer to selection mode for interaction.

### Enable Polyline Mode

Switch the viewer into Polyline mode using `setAnnotationMode('Polyline')`.

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
const togglePolyLine = () => {
  const viewer = viewerRef.current;
  viewer.annotation.setAnnotationMode('Polyline');
};
{% endraw %}
{% endhighlight %}
{% endtabs %}

#### Exit Polyline Mode

Switch back to normal mode using `setAnnotationMode('None')`:

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
const exitPolyLineMode = () => {
  const viewer = viewerRef.current;
  viewer.annotation.setAnnotationMode('None');
};
{% endraw %}
{% endhighlight %}
{% endtabs %}

### Add Polyline Programmatically

Use the [`addAnnotation`](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#addannotation) API to draw a polyline by specifying `vertexPoints` along with appearance properties.

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
const addPolyLine = () => {
  const viewer = viewerRef.current;
  viewer.annotation.addAnnotation('Polyline', {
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
  });
};
{% endraw %}
{% endhighlight %}
{% endtabs %}

## Customize Polyline Appearance

You can customize the appearance of a polyline annotation:

- **Stroke color and thickness**: Sets the color and width of the connected lines.
- **Fill color**: Applies only to closed line ending styles (`Closed`, `Round`, `Square`, `Diamond`).
- **Border style**: Switch between **Solid** and **Dashed** stroke styles. Changing the border style also affects the line endings.
- **Line ending styles**: Configure start and end styles using `Open`, `Closed`, `Round`, `Square`, or `Diamond`.

<!-- Add Polyline appearance customization image here -->
![Polyline appearance](<!-- image-path -->)

## Manage Polyline (Edit, Move, Resize, Delete)

### Edit Polyline

#### Edit Polyline (UI)

- Select a Polyline to view its vertex and resize handles.
- Drag any vertex handle to adjust the path, or drag the line to move it.
- Edit **stroke color**, **fill color** (for closed line endings), **thickness**, **opacity**, **border style**, and **line ending styles** using the annotation toolbar.

<!-- Add Polyline edit toolbar images here -->
![Edit polyline](<!-- image-path -->)

#### Edit Polyline Programmatically

Modify an existing Polyline programmatically using `editAnnotation()`.

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
const editPolyLine = () => {
  const viewer = viewerRef.current;
  let polyline = viewer.annotationCollection.find(
    annotation => annotation.subject === 'Polyline Annotation'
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
    viewer.annotation.editAnnotation(polyline);
  }
};
{% endraw %}
{% endhighlight %}
{% endtabs %}

### Delete Polyline

Delete an existing Polyline programmatically using `deleteAnnotationById()`:

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
const deleteAnnotation = () => {
  const viewer = viewerRef.current;
  if (viewer.annotationCollection.length > 0) {
    viewer.annotation.deleteAnnotationById(
      viewer.annotationCollection[viewer.annotationCollection.length - 1].annotationId
    );
  }
};
{% endraw %}
{% endhighlight %}
{% endtabs %}

See [**Delete Annotation**](../delete-annotation) for full deletion workflows through the UI and API.

### Comments

Use the [**Comments panel**](../comments) to add, view, and reply to threaded discussions linked to polyline annotations.

## Handle Polyline Events

The PDF Viewer provides annotation life-cycle events that notify when Polyline annotations are added, modified, selected, or removed. For the full list of available events, see [**Annotation Events**](../annotation-event).

## Export and Import

The PDF Viewer supports exporting and importing annotations. For details on supported formats and workflows, see [**Export and Import annotations**](../export-import/export-annotation).

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/react-pdf-viewer-examples/tree/master/Annotations/Polyline%20Annotation)

## See Also

- [Polygon Annotation](./polygon-annotation)
- [Line Annotation](./line-annotation)
- [Annotation Toolbar](../../toolbar-customization/annotation-toolbar)
- [Customize Context Menu](../../context-menu/custom-context-menu)
- [Comments Panel](../comments)
- [Annotation Events](../annotation-event)
- [Export and Import annotations](../export-import/export-annotation)
- [Delete Annotations](../delete-annotation)
