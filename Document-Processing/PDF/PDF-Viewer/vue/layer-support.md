---
layout: post
title: Layer Support in Vue PDF Viewer | Syncfusion
description: Learn how to view, toggle, edit, and manage PDF optional content layers in the Vue PDF Viewer, including layer panel, context menu, and programmatic APIs.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Layer Support in Vue PDF Viewer

Layers (also called optional content groups, or OCGs) let a PDF hold content that can be shown or hidden independently, such as drafting marks, watermarks, or language variants of the same drawing. The **Vue PDF Viewer** reads the layers defined in a PDF, lists them in the left navigation pane, and lets users change their visibility, properties, and print behavior.

![Layer Support in Vue PDF Viewer](images/pdf-layer-support.gif)

## Enable layer support

Layer support is enabled by default. The `enableLayerView` property defaults to `true`. Provide the `LayerView` module so that the layer panel and its APIs are available. When a layered PDF is loaded, a layer icon appears in the left navigation pane next to the bookmark and thumbnail icons.

To turn layer support off, set `:enableLayerView="false"`.

{% tabs %}
{% highlight html tabtitle="Composition API (App.vue)" %}
<template>
  <ejs-pdfviewer
    ref="pdfViewer"
    id="pdfViewer"
    :documentPath="documentPath"
    :resourceUrl="resourceUrl"
    :enableLayerView="true"
    style="height: 640px; display: block;"
  />
</template>

<script setup>
import { provide, ref } from 'vue';
import {
  PdfViewerComponent as EjsPdfviewer,
  LayerView,
  LinkAnnotation,
  BookmarkView,
  Magnification,
  ThumbnailView,
  Toolbar,
  Navigation,
  TextSearch,
  TextSelection,
  Print,
  Annotation
} from '@syncfusion/ej2-vue-pdfviewer';

const pdfViewer = ref(null);
const documentPath = window.location.origin + '/layered-document.pdf';
const resourceUrl = 'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib';

provide('PdfViewer', [
  LayerView,
  LinkAnnotation,
  BookmarkView,
  Magnification,
  ThumbnailView,
  Toolbar,
  Navigation,
  TextSearch,
  TextSelection,
  Print,
  Annotation
]);
</script>
{% endhighlight %}
{% endtabs %}

---

## Show and toggle layers

Click the layer icon in the left navigation pane to open the layer panel. The panel lists every layer in the document in the order defined by the PDF. Each layer has a checkbox that reflects its visibility.

* Select or clear a checkbox to show or hide that layer. The page re-renders in real time without reloading the document.
* Use **Space** on a focused row to toggle the checkbox from the keyboard.
* Annotations assigned to a layer follow that layer's visibility.
* Nested layers are indented under their parent layer.

### Read the layer collection

Read the document's layers through the `layerCollection` property of the `layerViewModule` instance. The collection holds `LayerNode` items. A node is either a `Layer` or a `LayerGroup`. Read `name`, `isVisible`, `isLocked`, and `printState` on each `Layer` node.

```ts
const listLayers = (): void => {
  const viewer = pdfViewer.value?.ej2Instances;
  const nodes = viewer?.layerViewModule.layerCollection || [];
  nodes.forEach((node: any) => {
    // A LayerGroup has no isVisible or isLocked property.
    console.log(node.name, node.isVisible, node.isLocked);
  });
};
```

---

## Edit layer properties

Right-click a layer row in the panel to open the layer context menu, then choose **Property**. The property panel lets you change the layer's name, visibility, lock state, and print state.

![Edit layer properties in Vue PDF Viewer](images/layer-property-panel.png)

You can also change a layer from code. Set the properties on the `Layer` object, then call `edit(layer)`. The method applies the new values and refreshes the viewer.

```ts
const viewer = pdfViewer.value?.ej2Instances;
const layer = viewer.layerViewModule.layerCollection[0];
layer.isVisible = false;
layer.isLocked = true;
viewer.layerViewModule.edit(layer);
```

---

## Manage layers programmatically

Use the `layerViewModule` methods to add, remove, reorder, and clear layers. Each change updates the layer panel and the document collection. When you download or save the document, the changes are included in the PDF.

| Method | Description |
|---|---|
| `addLayer(parent, name, visible)` | Creates a layer named `name` under `parent`. `parent` is a `Layer` or `LayerGroup`. `visible` sets the initial visibility. |
| `addGroup(parent, name)` | Creates a layer group named `name` under `parent`. `parent` is a `Layer` or `LayerGroup`. |
| `edit(layer)` | Applies the property values of `layer` and refreshes the viewer. |
| `remove(layer, removeGraphicalContent)` | Removes `layer` from the collection. |
| `removeAt(index, removeGraphicalContent)` | Removes the node at the zero-based `index`. |
| `move(layer, targetIndex, targetParent?)` | Moves `layer` to `targetIndex`. Pass `targetParent` to move the layer into another `Layer` or `LayerGroup`. |
| `clear()` | Removes all layers from the collection. |

Pass `removeGraphicalContent` as `true` to remove the content drawn on the layer along with the layer entry. Pass `false` to remove only the layer entry and keep the content.

```ts
const manageLayers = (): void => {
  const viewer = pdfViewer.value?.ej2Instances;
  const layerModule = viewer.layerViewModule;

  // Add a child layer under the first layer.
  const parent = layerModule.layerCollection[0];
  layerModule.addLayer(parent, 'Review Notes', true);

  // Add a nested group under the first layer.
  layerModule.addGroup(parent, 'Markups');

  // Move the second layer to index 0.
  const target = layerModule.layerCollection[1];
  layerModule.move(target, 0);

  // Remove the moved layer while keeping its graphical content.
  layerModule.remove(target, false);
};
```

---

## Assign annotations to a layer

New annotations can be assigned to an existing layer so that toggling the layer also shows or hides those annotations.

* Select the target layer in the layer panel before drawing an annotation, or set the layer assignment through the annotation settings or property panel.
* When a layer is hidden, all annotations assigned to it are hidden on the page.
* When a layer is locked, changes to its visibility are blocked unless unlocked first.

![Assign annotations to a layer in Vue PDF Viewer](images/assign-annotations-to-layer.png)

```ts
const addAnnotationToLayer = (): void => {
  const viewer = pdfViewer.value?.ej2Instances;
  const selectedLayer = viewer.layerViewModule.layerCollection[0];
  if (!selectedLayer) {
    return;
  }
  viewer.annotation.addAnnotation('FreeText', {
    offset: { x: 120, y: 120 },
    width: 180,
    height: 40,
    defaultText: 'Layer Note',
    pageNumber: 1,
    layer: selectedLayer
  });
};
```

---

## Layer events

The viewer raises events before and after layer actions so you can validate, log, or react to changes. Cancelable events expose a `cancel` property on their arguments. Set `args.cancel = true` in a `*Changing` handler to block the action.

| Event | Trigger | Cancelable |
|---|---|---|
| `layerAdded` | Fired after a layer or group is added. | No |
| `layerRemoved` | Fired after a layer or group is removed. | No |
| `layerMoved` | Fired after a layer or group is reordered or moved. | No |
| `layerVisibilityChanging` | Fired before a layer's visibility changes. | Yes |
| `layerVisibilityChanged` | Fired after a layer's visibility changes. | No |
| `layerPropertyChanged` | Fired after a layer's properties are updated. | No |

```html
<template>
  <ejs-pdfviewer
    ref="pdfViewer"
    id="pdfViewer"
    :documentPath="documentPath"
    :resourceUrl="resourceUrl"
    :enableLayerView="true"
    :layerVisibilityChanging="onLayerVisibilityChanging"
    :layerVisibilityChanged="onLayerVisibilityChanged"
    :layerAdded="onLayerAdded"
    :layerRemoved="onLayerRemoved"
    :layerMoved="onLayerMoved"
    :layerPropertyChanged="onLayerPropertyChanged"
    style="height: 640px; display: block;"
  />
</template>

<script setup>
const onLayerVisibilityChanging = (args) => {
  if (args.layer && args.layer.isLocked) {
    args.cancel = true;
  }
};

const onLayerVisibilityChanged = (args) => {
  console.log(args.layer?.name, args.isVisible);
};

const onLayerAdded = (args) => {
  console.log('Added layer:', args.layer?.name);
};

const onLayerRemoved = (args) => {
  console.log('Removed layer:', args.layer?.name);
};

const onLayerMoved = (args) => {
  console.log('Moved layer:', args.layer?.name, 'to', args.targetIndex);
};

const onLayerPropertyChanged = (args) => {
  console.log('Updated layer:', args.layer?.name);
};
</script>
```

---

## API reference

### PdfViewerComponent property

| Property | Type | Default | Description |
|---|---|---|---|
| `enableLayerView` | `boolean` | `true` | Enables or disables the layer navigation pane and `layerViewModule`. |

### LayerView module (`viewer.layerViewModule`)

| Member | Type | Description |
|---|---|---|
| `layerCollection` | `LayerNode[]` | The layers and layer groups in the document. The collection is empty when the document has no layers. |
| `addLayer(parent, name, visible)` | `void` | Creates a layer under `parent`. `parent` is `Layer \| LayerGroup`. |
| `addGroup(parent, name)` | `void` | Creates a layer group under `parent`. `parent` is `Layer \| LayerGroup`. |
| `edit(layer)` | `void` | Applies the property values of `layer` and refreshes the viewer. |
| `remove(layer, removeGraphicalContent)` | `void` | Removes `layer` from the collection. |
| `removeAt(index, removeGraphicalContent)` | `void` | Removes the node at the zero-based `index`. |
| `move(layer, targetIndex, targetParent?)` | `void` | Moves `layer` to `targetIndex` within `targetParent`. |
| `clear()` | `void` | Removes all layers from the collection. |

### LayerNode, Layer, and LayerGroup properties

| Class | Property | Type | Default | Description |
|---|---|---|---|---|
| `LayerNode` | `name` | `string` | `''` | The display name of the layer node. |
| `Layer` | `isVisible` | `boolean` | `true` | Shows or hides the layer in the viewer. |
| `Layer` | `isLocked` | `boolean` | `false` | Locks the layer against user changes. |
| `Layer` | `printState` | `LayerPrintState` | `LayerPrintState.AlwaysPrint` | Sets the print behavior of the layer. |
| `Layer` | `layers` | `LayerNode[]` | `[]` | The child layers and layer groups of the layer. |
| `LayerGroup` | `layers` | `LayerNode[]` | `[]` | The child layers and layer groups of the group. |

### LayerPrintState values

| Value | Description |
|---|---|
| `LayerPrintState.AlwaysPrint` | The layer is always included in print output. |
| `LayerPrintState.NeverPrint` | The layer is never included in print output. |
| `LayerPrintState.PrintWhenVisible` | The layer is included in print output only when it is visible. |

### Toolbar item

| Name | Type | Description |
|---|---|---|
| `LayerViewTool` | `ToolbarItem` | Identifies the layer view toolbar item that opens the layer panel. |

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/vue-pdf-viewer-examples/tree/master/PDF%20Layers).
