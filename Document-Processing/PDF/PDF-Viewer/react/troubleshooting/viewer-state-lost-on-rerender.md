---
layout: post
title: Viewer State Lost in React PDF Viewer | Syncfusion
description: Fix lost document, page, and zoom state in the React PDF Viewer after a re-render or tab switch by keeping the viewer instance alive.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Lost Viewer State in React PDF Viewer

The viewer can lose its loaded document, current page, zoom, or annotations when React removes the component and creates it again. The viewer keeps this state in the component instance, so a new instance starts empty.

## Common causes

- A tab or route switch removes the component from the page. React creates a new instance when the user returns.
- A parent re-renders with a changed `key`, or defines the component inline, so React remounts it.
- In development, React Strict Mode creates, removes, and creates components again to find side-effect problems.

## Resolve the issue

1. Keep the component mounted. Hide an inactive tab with CSS (`display: none`) instead of removing the component from the tree.
2. Keep a stable `key` and define the component outside other components.
3. Load the document in a `resourcesLoaded` handler or an effect that can run twice safely. Do not rely on a single run.
4. Before the component is removed, save the values you need, such as `currentPageNumber` and `zoomPercentage`. Use `exportAnnotation()` to save annotations. Restore them after the document loads again.

## See also

- [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded)
- [Resolve document loading issues](./document-loading-issues)
