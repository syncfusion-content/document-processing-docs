---
layout: post
title: Layer Support in Angular PDF Viewer | Syncfusion
description: Learn how to view, toggle, edit, and manage PDF optional content layers in the Angular PDF Viewer, including layer panel, context menu, and programmatic APIs.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

<!-- Reviewer note: this page documents the proposed layer API from the Layer Specification. Confirm each symbol against the shipped implementation before publishing. -->

# Layer Support in Angular PDF Viewer

Layers (also called optional content groups, or OCGs) let a PDF hold content that can be shown or hidden independently, such as drafting marks, watermarks, or language variants of the same drawing. The **Angular PDF Viewer** reads the layers defined in a PDF, lists them in the left navigation pane, and lets users change their visibility, properties, and print behavior.

Layer support works in **standalone** mode, where the viewer renders pages in the browser using the `resourceUrl` setting. It is not available in server-backed mode (`serviceUrl`).

## Enable layer support

Set `enableLayerView` to `true` and inject the `LayerViewService` module. When the layer module is injected and a layered PDF is loaded, a layer icon appears in the left navigation pane next to the bookmark and thumbnail icons.

{% tabs %}
{% highlight ts tabtitle="Standalone" %}

import { Component, ViewChild } from '@angular/core';
import {
  PdfViewerComponent,
  PdfViewerModule,
  LayerViewService,
  LinkAnnotationService,
  BookmarkViewService,
  MagnificationService,
  ThumbnailViewService,
  ToolbarService,
  NavigationService,
  TextSearchService,
  TextSelectionService,
  PrintService,
  AnnotationService
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  template: `
    <ejs-pdfviewer
      #pdfviewer
      id="pdfViewer"
      [documentPath]="document"
      [resourceUrl]="resource"
      [enableLayerView]="true"
      style="height:640px;display:block">
    </ejs-pdfviewer>
  `,
  providers: [
    LayerViewService,
    LinkAnnotationService,
    BookmarkViewService,
    MagnificationService,
    ThumbnailViewService,
    ToolbarService,
    NavigationService,
    TextSearchService,
    TextSelectionService,
    PrintService,
    AnnotationService
  ]
})
export class AppComponent {
  @ViewChild('pdfviewer') public viewer: PdfViewerComponent;
  public document: string = 'https://cdn.syncfusion.com/content/pdf/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib';
}

{% endhighlight %}
{% endtabs %}

---

## Show and toggle layers

Click the layer icon in the left navigation pane to open the layer panel. The panel lists every layer in the document in the order defined by the PDF. Each layer has a checkbox that reflects its visibility.

* Select or clear a checkbox to show or hide that layer. The page re-renders in real time without reloading the document.
* Use **Space** or **Enter** on a focused row to toggle the checkbox from the keyboard.
* Annotations assigned to a layer follow that layer's visibility.
* Nested layers are indented under their parent layer.

### Read the layer collection

Read the document's layers through the `layerCollection` property of the `layerViewModule` instance. Each `Layer` exposes its name, lock state, visibility, and print state.

```ts
import { Component, ViewChild } from '@angular/core';
import { PdfViewerComponent, Layer } from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  template: `
    <ejs-pdfviewer #pdfviewer id="pdfViewer"
      [documentPath]="document"
      [resourceUrl]="resource"
      [enableLayerView]="true"
      style="height:640px;display:block">
    </ejs-pdfviewer>
    <button ejs-button (click)="listLayers()">List layers</button>
  `
})
export class AppComponent {
  @ViewChild('pdfviewer') public viewer: PdfViewerComponent;
  public document: string = 'https://cdn.syncfusion.com/content/pdf/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib';

  listLayers(): void {
    const layers: Layer[] = this.viewer.layerViewModule.layerCollection;
    layers.forEach((layer: Layer) => {
      console.log(layer.name, layer.isVisible, layer.isLocked);
    });
  }
}
```

---

## Edit layer properties

Right-click a layer row in the panel to open the layer context menu, then choose **Properties**. The property panel lets you change the layer's name, visibility, lock state, and print state.

* Select **Apply** to save your changes. The changes are written to the PDF and the layer row refreshes.
* Select **Cancel** to keep the existing values.
* Fields that the document does not allow you to change are disabled, and the panel explains why. The stored value is not changed.
* Press **Escape** or click outside the menu to close it without making changes.

You can also open the property panel from code:

```ts
this.viewer.layerViewModule.edit(this.viewer.layerViewModule.layerCollection[0]);
```

---

## Manage layers programmatically

Use the `layerViewModule` methods to add, remove, reorder, and clear layers. Each change updates the layer panel and the document collection. When you download or save the document, the changes are included in the PDF.

| Method | Description |
|---|---|
| `add(name, visible?)` | Adds a new layer at the end of the collection. `visible` defaults to `true`. |
| `remove(name, removeGraphicalContent?)` | Removes the layer with the given name. |
| `remove(layer, removeGraphicalContent?)` | Removes the layer instance. |
| `removeAt(index, removeGraphicalContent?)` | Removes the layer at the zero-based index. |
| `move(targetIndex, layer)` | Moves the layer to `targetIndex`. |
| `clear()` | Removes all layers from the collection. |
| `edit(layer)` | Opens the property panel for the layer. |

`removeGraphicalContent` defaults to `false`. Set it to `true` to remove the content drawn on the layer along with the layer entry.

```ts
import { Component, ViewChild } from '@angular/core';
import { PdfViewerComponent, LayerPrintState } from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  template: `
    <ejs-pdfviewer #pdfviewer id="pdfViewer"
      [documentPath]="document"
      [resourceUrl]="resource"
      [enableLayerView]="true"
      style="height:640px;display:block">
    </ejs-pdfviewer>
    <button ejs-button (click)="addNotesLayer()">Add Notes layer</button>
    <button ejs-button (click)="removeFirstLayer()">Remove first layer</button>
    <button ejs-button (click)="moveLastLayerToTop()">Move last layer to top</button>
  `
})
export class AppComponent {
  @ViewChild('pdfviewer') public viewer: PdfViewerComponent;
  public document: string = 'https://cdn.syncfusion.com/content/pdf/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib';

  addNotesLayer(): void {
    this.viewer.layerViewModule.add('Notes', true);
  }

  removeFirstLayer(): void {
    this.viewer.layerViewModule.removeAt(0, false);
  }

  moveLastLayerToTop(): void {
    const layers = this.viewer.layerViewModule.layerCollection;
    this.viewer.layerViewModule.move(0, layers[layers.length - 1]);
  }
}
```

Layer names must not be empty or contain only spaces. The viewer rejects such names and leaves the collection unchanged.

---

## Assign annotations to a layer

Set the `layer` property on an annotation's settings before you create the annotation. The saved annotation belongs to that layer, so hiding the layer also hides the annotation.

```ts
import { Component, ViewChild } from '@angular/core';
import { PdfViewerComponent } from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  template: `
    <ejs-pdfviewer #pdfviewer id="pdfViewer"
      [documentPath]="document"
      [resourceUrl]="resource"
      [enableLayerView]="true"
      style="height:640px;display:block">
    </ejs-pdfviewer>
  `
})
export class AppComponent {
  @ViewChild('pdfviewer') public viewer: PdfViewerComponent;
  public document: string = 'https://cdn.syncfusion.com/content/pdf/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/23.2.6/dist/ej2-pdfviewer-lib';

  addNoteOnNotesLayer(): void {
    this.viewer.layerViewModule.add('Review Notes', true);
    const layers = this.viewer.layerViewModule.layerCollection;
    this.viewer.freeTextSettings.layer = layers[layers.length - 1];
  }
}
```

The `layer` property is available on the annotation settings classes, such as `freeTextSettings`, `stickyNotesSettings`, `highlightSettings`, and `rectangleSettings`.

---

## Print behavior

Each layer has a print state that controls whether its content prints. Set `printState` to one of the `LayerPrintState` values:

| Value | Behavior |
|---|---|
| `LayerPrintState.alwaysPrint` | The layer prints even when it is hidden on screen. This is the default. |
| `LayerPrintState.neverPrint` | The layer is omitted from the printout, even when it is visible on screen. |
| `LayerPrintState.printWhenVisible` | The layer prints only when it is visible on screen. |

```ts
import { LayerPrintState } from '@syncfusion/ej2-angular-pdfviewer';

const layer = this.viewer.layerViewModule.layerCollection[0];
layer.printState = LayerPrintState.printWhenVisible;
```

The print state is saved with the document.

---

## Documents without layers

If a PDF has no layers, `layerCollection` is an empty array, and the layer panel shows an empty state message. If editing is permitted, you can use `add` to create the first layer.

---

## Document changes

When you load a different document or destroy the viewer, the layers from the previous document are removed. The layer panel shows only the layers of the new document, with their initial visibility.

---

## Important notes

- Layer support is available only in **standalone** mode. In server-backed mode, the viewer does not request layer data and does not show the layer editing controls.
- Layer operations run in the browser. They do not send requests to the server.
- Inject `LayerViewService` only when you need layer support, to keep the bundle size small.
- Layer changes do not appear in the annotation undo and redo history.
- Layer names are shown as plain text. Markup in a layer name is not rendered.
