---
layout: post
title: Viewer State Lost on Re-render or Tab Switch in JavaScript (ES5) PDF Viewer | Syncfusion
description: Resolve lost JavaScript (ES5) PDF Viewer state, such as the loaded document and page, after a re-render or tab switch.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Lost Viewer State on Re-render or Tab Switch

The viewer can lose its loaded document, current page, zoom, or annotations when its instance is destroyed and created again. The viewer keeps this state in the instance, so a new instance starts empty.

## Common causes

- Calling `destroy()`, or replacing the container element's HTML, removes the viewer instance.
- Calling `appendTo` again creates a new instance with no document, page, or zoom.

## Resolve the issue

1. Create the viewer once and reuse the instance. Hide an inactive tab with CSS instead of removing the container.
2. Do not replace the HTML that contains the viewer element.
3. Load the document in the `resourcesLoaded` event after each new instance.
4. Before the viewer is destroyed, save the values you need, such as `currentPageNumber` and `zoomPercentage`. Use `exportAnnotation()` to save annotations. Restore them after the document loads again.

## See also

- [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded)
- [Resolve document loading issues](./document-loading-issues)
