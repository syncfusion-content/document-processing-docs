---
layout: post
title: Viewer State Lost on Re-render or Tab Switch in Angular PDF Viewer | Syncfusion
description: Resolve lost Angular PDF Viewer state, such as the loaded document and page, after a re-render or tab switch.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Lost Viewer State on Re-render or Tab Switch

The viewer can lose its loaded document, current page, zoom, or annotations when its instance is destroyed and created again. The viewer keeps this state in the instance, so a new instance starts empty.

## Common causes

- Angular destroys the component when a route changes or when `*ngIf` removes it. A new instance starts empty.
- A parent that re-renders the viewer with a changed `*ngFor` or `trackBy` identity creates a new instance.

## Resolve the issue

1. Keep the component alive. Hide an inactive tab with CSS (`[hidden]` or `display: none`) instead of `*ngIf`.
2. Use a stable `trackBy` when the viewer is inside `*ngFor`.
3. Load the document in the `resourcesLoaded` event, which fires once per instance.
4. Before the viewer is destroyed, save the values you need, such as `currentPageNumber` and `zoomPercentage`. Use `exportAnnotation()` to save annotations. Restore them after the document loads again.

## See also

- [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded)
- [Resolve document loading issues](./document-loading-issues)
