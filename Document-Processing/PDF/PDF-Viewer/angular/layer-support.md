---
layout: post
title: Layer Support in Angular PDF Viewer | Syncfusion
description: Learn how to view, toggle, edit, and manage PDF optional content layers in the Angular PDF Viewer, including layer panel, context menu, and programmatic APIs.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Layer Support in Angular PDF Viewer

Layers (also called optional content groups, or OCGs) let a PDF hold content that can be shown or hidden independently, such as drafting marks, watermarks, or language variants of the same drawing. The **Angular PDF Viewer** reads the layers defined in a PDF, lists them in the left navigation pane, and lets users change their visibility, properties, and print behavior.

Layer support works in **standalone** mode, where the viewer renders pages in the browser using the `resourceUrl` setting. It is not available in server-backed mode (`serviceUrl`).

## Enable layer support

Layer support is enabled by default. The `enableLayerView` property defaults to `true`. Inject the `LayerViewService` module so that the layer panel and its APIs are available. When a layered PDF is loaded, a layer icon appears in the left navigation pane next to the bookmark and thumbnail icons.

To turn layer support off, set `[enableLayerView]="false"`.

The samples on this page load `layered-document.pdf` from the root of the application's web server, using `window.location.origin`. Place the PDF in the static assets folder that the server serves at the site root. In Angular 17 and later, this is the `public` folder of the project.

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
  public document: string = window.location.origin + '/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib';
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

Read the document's layers through the `layerCollection` property of the `layerViewModule` instance. The collection holds `LayerNode` items. A node is either a `Layer` or a `LayerGroup`. Cast a node to `Layer` to read its `name`, `isVisible`, `isLocked`, and `printState`.

```ts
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
  AnnotationService, Layer, LayerNode
} from '@syncfusion/ej2-angular-pdfviewer';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  template: `
    <ejs-pdfviewer #pdfviewer id="pdfViewer"
      [documentPath]="document"
      [resourceUrl]="resource"
      [enableLayerView]="true"
      style="height:640px;display:block">
    </ejs-pdfviewer>
    <button ejs-button (click)="listLayers()">List layers</button>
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
    AnnotationService]
})
export class PDFViewerComponent {
  @ViewChild('pdfviewer') public viewer?: PdfViewerComponent;
  public document: string = window.location.origin + '/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib';
  listLayers(): void {
    const nodes: LayerNode[] = this.viewer?.layerViewModule.layerCollection as LayerNode[];
    nodes.forEach((node: LayerNode) => {
      // A LayerGroup has no isVisible or isLocked property.
      const layer = node as Layer;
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

You can also change a layer from code. Set the properties on the `Layer` object, then call `edit(layer)`. The method applies the new values and refreshes the viewer.

```ts
const layer = this.viewer.layerViewModule.layerCollection[0] as Layer;
layer.isVisible = false;
layer.isLocked = true;
this.viewer.layerViewModule.edit(layer);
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
  AnnotationService, Layer, LayerGroup
} from '@syncfusion/ej2-angular-pdfviewer';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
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
    AnnotationService],
  template: `
    <ejs-pdfviewer #pdfviewer id="pdfViewer"
      [documentPath]="document"
      [resourceUrl]="resource"
      [enableLayerView]="true"
      style="height:640px;display:block">
    </ejs-pdfviewer>
    <button ejs-button (click)="addNotesLayer()">Add Notes layer</button>
    <button ejs-button (click)="addNotesGroup()">Add Notes group</button>
    <button ejs-button (click)="removeFirstLayer()">Remove first layer</button>
    <button ejs-button (click)="moveLastLayerToTop()">Move last layer to top</button>
    <button ejs-button (click)="clearLayers()">Clear layers</button>
  `
})
export class PDFViewerComponent {
  @ViewChild('pdfviewer') public viewer?: PdfViewerComponent;
  public document: string = window.location.origin + '/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib';
  addNotesLayer(): void {
    const parent = this.viewer?.layerViewModule.layerCollection[0] as Layer | LayerGroup;
    if (parent) {
      this.viewer?.layerViewModule.addLayer(parent, 'Notes', true);
    }
  }
  addNotesGroup(): void {
    const parent = this.viewer?.layerViewModule.layerCollection[0] as Layer | LayerGroup;
    if (parent) {
      this.viewer?.layerViewModule.addGroup(parent, 'Notes group');
    }
  }
  removeFirstLayer(): void {
    this.viewer?.layerViewModule.removeAt(0, false);
  }
  moveLastLayerToTop(): void {
    const layers: any = this.viewer?.layerViewModule.layerCollection;
    if (layers?.length === 0) {
      return;
    }
    const last = layers[layers.length - 1] as Layer;
    this.viewer?.layerViewModule.move(last, 0);
  }
  clearLayers(): void {
    this.viewer?.layerViewModule.clear();
  }
}
```

Layer names must not be empty or contain only spaces. The viewer rejects such names and leaves the collection unchanged.

---

## Assign annotations to a layer

Set the `layer` property on an annotation's settings before you create the annotation. The saved annotation belongs to that layer, so hiding the layer also hides the annotation.

```ts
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
  AnnotationService, Layer, FreeTextSettings
} from '@syncfusion/ej2-angular-pdfviewer';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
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
    AnnotationService],
  template: `
    <ejs-pdfviewer #pdfviewer id="pdfViewer"
      [documentPath]="document"
      [resourceUrl]="resource"
      [enableLayerView]="true"
      style="height:640px;display:block">
    </ejs-pdfviewer>
    <button ejs-button (click)="addNoteOnFirstLayer()">Add FreeText on layer</button>
  `
})
export class PDFViewerComponent {
  @ViewChild('pdfviewer') public viewer?: PdfViewerComponent;
  public document: string = window.location.origin + '/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib';

  addNoteOnFirstLayer(): void {
    if (!this.viewer) {
      return;
    }
    const layer = this.viewer.layerViewModule.layerCollection[0] as Layer;
    if (!layer) {
      return;
    }
    this.viewer.annotation.addAnnotation('FreeText', {
      offset: { x: 100, y: 100 },
      width: 200,
      height: 60,
      pageNumber: 0,
      defaultText: 'Layer based FreeText annotation',
      //assign annotations to a layer
      layer: layer
    } as FreeTextSettings);
  }
}
```

The `layer` property is available on the annotation settings classes, such as `freeTextSettings`, `stickyNotesSettings`, `highlightSettings`, `underlineSettings`, `squigglySettings`, `strikethroughSettings`, `lineSettings`, `arrowSettings`, `rectangleSettings`, `circleSettings`, `polygonSettings`, `inkAnnotationSettings`, `stampSettings`, and `calloutSettings`.

---

## Print behavior

Each layer has a print state that controls whether its content prints. Set `printState` to one of the `LayerPrintState` values:

| Value | Behavior |
|---|---|
| `LayerPrintState.AlwaysPrint` | The layer prints even when it is hidden on screen. This is the default. |
| `LayerPrintState.NeverPrint` | The layer is omitted from the printout, even when it is visible on screen. |
| `LayerPrintState.PrintWhenVisible` | The layer prints only when it is visible on screen. |

```ts
import { Layer, LayerPrintState } from '@syncfusion/ej2-angular-pdfviewer';

const layer = this.viewer.layerViewModule.layerCollection[0] as Layer;
layer.printState = LayerPrintState.PrintWhenVisible;
this.viewer.layerViewModule.edit(layer);
```

The print state is saved with the document.

---

## Layer events

The viewer raises an event for each layer change. Bind the events on `ejs-pdfviewer`. Use the event to read the change, or set `args.cancel` to `true` where the event supports it.

| Event | When it runs | Event arguments |
|---|---|---|
| `layerAdded` | A layer or layer group is added. | `layer: LayerNode`, `parent: LayerNode \| null` |
| `layerRemoved` | A layer or layer group is removed. | `layer: LayerNode`, `removeGraphicalContent: boolean` |
| `layerMoved` | A layer is moved in the layer hierarchy. | `layer: Layer`, `targetIndex: number`, `targetParent?: LayerGroup` |
| `layerVisibilityChanging` | Before the visibility of a layer changes. Set `cancel` to `true` to stop the change. | `layer: Layer`, `currentVisibility: boolean`, `newVisibility: boolean`, `cancel: boolean` |
| `layerVisibilityChanged` | After the visibility of a layer changes. | `layer: Layer`, `isVisible: boolean` |
| `layerPropertyChanged` | After one or more properties of a layer are updated. | `layer: Layer` |

The following example logs each event and stops locked layers from changing visibility.

```ts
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
    AnnotationService],

  template: `
    <ejs-pdfviewer #pdfviewer id="pdfViewer"
      [documentPath]="document"
      [resourceUrl]="resource"
      [enableLayerView]="true"
      (layerAdded)="onLayerAdded($event)"
      (layerRemoved)="onLayerRemoved($event)"
      (layerMoved)="onLayerMoved($event)"
      (layerVisibilityChanging)="onLayerVisibilityChanging($event)"
      (layerVisibilityChanged)="onLayerVisibilityChanged($event)"
      (layerPropertyChanged)="onLayerPropertyChanged($event)"
      style="height:640px;display:block">
    </ejs-pdfviewer>
  `
})
export class PDFViewerComponent {
  @ViewChild('pdfviewer') public viewer?: PdfViewerComponent;
  public document: string = window.location.origin + '/layered-document.pdf';
  public resource: string = 'https://cdn.syncfusion.com/ej2/35.2.17/dist/ej2-pdfviewer-lib';

  onLayerAdded(args: any): void {
    console.log('Layer added:', args.layer);
  }
  onLayerRemoved(args: any): void {
    console.log('Layer removed:', args.layer, args.removeGraphicalContent);
  }
  onLayerMoved(args: any): void {
    console.log('Layer moved:', args.layer, args.targetIndex, args.targetParent);
  }
  onLayerVisibilityChanging(args: any): void {
    // Keep locked layers visible.
    if (args.layer && args.layer.isLocked) {
      args.cancel = true;
    }
  }
  onLayerVisibilityChanged(args: any): void {
    console.log('Layer visibility changed:', args.layer, args.isVisible);
  }
  onLayerPropertyChanged(args: any): void {
    console.log('Layer properties updated:', args.layer);
  }
}
```

---

## Documents without layers

If a PDF has no layers, `layerCollection` is an empty array, and the layer panel shows an empty state message.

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

---

## API reference

### PdfViewer members

| Member | Type | Default | Description |
|---|---|---|---|
| `enableLayerView` | `boolean` | `true` | Turns the layer view feature on or off. Set it to `false` to disable layer support. |
| `layerViewModule` | `LayerView` | | Gives access to the layer operations and the layer collection. |
| `layerAdded`, `layerRemoved`, `layerMoved`, `layerVisibilityChanging`, `layerVisibilityChanged`, `layerPropertyChanged` | Event | | Events described in [Layer events](#layer-events). |

### LayerView members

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
