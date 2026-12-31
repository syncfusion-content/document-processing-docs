---
layout: post
title: Annotation Lock Issues in JavaScript ES5 PDF Viewer | Syncfusion
description: Find out why annotations cannot be selected, moved, edited or deleted in the JavaScript ES5 PDF Viewer because of lock, interaction or read-only settings.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotations That Cannot Be Edited in JavaScript ES5 PDF Viewer

When users cannot select, move, resize, edit or delete an annotation, a lock or read-only setting is usually the cause. Check the settings below from the broadest to the narrowest.

## Check the settings

| Setting | Effect when it is on | Where to look |
|---|---|---|
| `readOnlySettings.annotations` | Users cannot add, select, move, resize, edit or delete any annotation. Comments are read only too. | [Read-only mode](../how-to/read-only-settings) |
| `readOnlySettings.comments` | Existing comments stay visible, but users cannot add, edit, reply to or delete them. | [Read-only mode](../how-to/read-only-settings) |
| `annotationSettings.isLock` | Annotations cannot be moved, resized, edited or deleted. | [Annotation permissions](../annotations/annotation-permission) |
| Per-type `isLock`, for example `rectangleSettings` | The same lock, for one annotation type only. | Lock annotations |
| `allowedInteractions` | Lists the actions that stay available on a locked annotation. | [Annotation permissions](../annotations/annotation-permission) |
| `enableAnnotation` and `enableAnnotationToolbar` | When `false`, the annotation tools and toolbar are not available. | [Feature modules](../feature-module) |

## Steps

1. Search your code for `readOnlySettings`. If `annotations` is `true`, nothing can be edited. Set it to `false` or remove it.
2. Search for `isLock: true` in `annotationSettings` and in the per-type settings. A locked annotation cannot be moved, resized or edited.
3. Check `allowedInteractions`. The values are `Select`, `Move`, `Resize`, `Delete`, `PropertyChange` and `None`. Add the actions users need. For example, a locked annotation can still be deleted when `AllowedInteraction.Delete` is in the list.
4. Confirm `Annotation` is passed to `ej.pdfviewer.PdfViewer.Inject` before you create the viewer and that `enableAnnotation` is not `false`.

## Lock an annotation but let users select and delete it

```html
<link href="https://cdn.syncfusion.com/ej2/36.1.28/material.css" rel="stylesheet" />
<script src="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2.min.js"></script>
<div id="PdfViewer" style="height:640px"></div>
```

{% tabs %}
{% highlight js tabtitle="Standalone" %}
ej.pdfviewer.PdfViewer.Inject(
  ej.pdfviewer.Toolbar,
  ej.pdfviewer.Annotation,
  ej.pdfviewer.TextSelection
);



var viewer = new ej.pdfviewer.PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib',
  annotationSettings: { isLock: true, allowedInteractions: [ej.pdfviewer.AllowedInteraction.Select, ej.pdfviewer.AllowedInteraction.Delete] }
});
viewer.appendTo('#PdfViewer');
{% endhighlight %}
{% endtabs %}

N> `annotationSettings` sets the default for annotations created after it is applied. Per-type settings such as `highlightSettings` or `rectangleSettings` set the lock for that type.

## See also

* [Annotation permissions](../annotations/annotation-permission)
* [Read-only mode](../how-to/read-only-settings)
