---
layout: post
title: Viewer State Lost on Re-render or Tab Switch in ASP.NET Core PDF Viewer | Syncfusion
description: Resolve lost ASP.NET Core PDF Viewer state, such as the loaded document and page, after a re-render or tab switch.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Lost Viewer State on Re-render or Tab Switch

The viewer can lose its loaded document, current page, zoom, or annotations when its instance is destroyed and created again. The viewer keeps this state in the instance, so a new instance starts empty.

## Common causes

- A full page reload, or a partial view or AJAX update that replaces the viewer's HTML, creates a new instance.
- Re-rendering the tag helper with a new ID creates a new instance with no document, page, or zoom.

## Resolve the issue

1. Keep the viewer element in the page. Hide an inactive tab with CSS instead of replacing the partial view.
2. Do not replace the HTML that contains the viewer element.
3. Load the document in the `resourcesLoaded` event after each new instance.
4. Before the viewer is destroyed, save the values you need, such as `currentPageNumber` and `zoomPercentage`. Use `exportAnnotation()` to save annotations. Restore them after the document loads again.

## See also

- [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded)
- [Resolve document loading issues](./document-loading-issues)
