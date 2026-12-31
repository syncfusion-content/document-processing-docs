---
layout: post
title: Viewer State Lost on Re-render or Tab Switch in Vue PDF Viewer | Syncfusion
description: Resolve lost Vue PDF Viewer state, such as the loaded document and page, after a re-render or tab switch.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Lost Viewer State on Re-render or Tab Switch

The viewer can lose its loaded document, current page, zoom, or annotations when its instance is destroyed and created again. The viewer keeps this state in the instance, so a new instance starts empty.

## Common causes

- Vue destroys the component when `v-if` removes it or a route changes. A new instance starts empty.
- A changed `key` on the component makes Vue create a new instance.

## Resolve the issue

1. Keep the component alive. Use `v-show` instead of `v-if` for tabs, or wrap the component in `<KeepAlive>`.
2. Use a stable `key` on the viewer.
3. Load the document in the `resourcesLoaded` event, which fires once per instance.
4. Before the viewer is destroyed, save the values you need, such as `currentPageNumber` and `zoomPercentage`. Use `exportAnnotation()` to save annotations. Restore them after the document loads again.

## See also

- [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded)
- [Resolve document loading issues](./document-loading-issues)
