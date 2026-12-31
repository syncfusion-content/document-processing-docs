---
layout: post
title: Viewer State Lost on Re-render or Tab Switch in React PDF Viewer | Syncfusion
description: Resolve lost PDF Viewer state, such as the loaded document and page, after a React re-render, tab switch, or Strict Mode double mount.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Lost Viewer State on Re-render, Tab Switch, or React Strict Mode

The viewer can lose its loaded document, current page, zoom, or annotations when React unmounts and mounts the component again. The viewer keeps this state in the component instance, so a new instance starts empty.

## Common causes

- A tab or route switch unmounts the component. React creates a new instance when the user returns.
- A parent re-renders with a changed `key`, or defines the component inline, so React remounts it.
- In development, React Strict Mode mounts, unmounts, and mounts components again to find side-effect problems.

## Resolve the issue

1. Keep the component mounted. Hide an inactive tab with CSS (`display: none`) instead of removing the component from the tree.
2. Keep a stable `key` and define the component outside other components.
3. Load the document in a `resourcesLoaded` handler or an effect that can run twice safely. Do not rely on a single run.
4. Before the component unmounts, save the values you need, such as `currentPageNumber` and `zoomPercentage`. Use `exportAnnotation()` to save annotations. Restore them after the document loads again.

## See also

- [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded)
- [Resolve document loading issues](./document-loading-issues)
