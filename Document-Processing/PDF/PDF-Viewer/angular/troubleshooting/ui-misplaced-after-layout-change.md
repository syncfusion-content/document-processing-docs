---
layout: post
title: PDF Viewer UI Elements Misplaced After a Layout Change in Angular | Syncfusion
description: Fix mispositioned Angular PDF Viewer UI elements after a dynamic layout change by calling the updateViewerContainer method.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Misplaced UI Elements After a Layout Change

The viewer calculates the size of its toolbar, sidebar, and pages when it renders. If the container changes size later, for example when a side panel opens or a split pane is dragged, the elements can appear in the wrong place.

Call `updateViewerContainer()` after the layout change. The method recalculates the viewer styles for the current layout.

```ts
@ViewChild('pdfviewer') public viewer: PdfViewerComponent;

onPanelToggle(): void {
  this.panelOpen = !this.panelOpen;
  // Wait for the new layout, then update the viewer.
  setTimeout(() => this.viewer.updateViewerContainer());
}
```

## See also

- [Resolve missing icons or a broken layout](./missing-icons-or-broken-layout)
