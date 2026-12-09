---
layout: post
title: Thumbnails in TypeScript PPTX Editor | Syncfusion
description: Learn how to enable or disable the thumbnail panel and set its size in the TypeScript PPTX Editor.
platform: document-processing
control: Thumbnails
documentation: ug
domainurl: ##DomainURL##
---

# Thumbnails in TypeScript PPTX Editor

The thumbnail panel shows a scrollable list of slide previews on the left of the editor. Selecting a thumbnail opens that slide. The panel is available when the `ThumbnailView` module is injected and `enableThumbnail` is `true`.

## Enable or disable thumbnails

Inject `ThumbnailView` and set `enableThumbnail` to show the panel. The default value is `true`. Set `enableThumbnail` to `false` to remove the panel. Changing the property at runtime mounts or removes the panel without reloading the presentation.

`thumbnailPanelVisible` expands or collapses the panel while the feature stays enabled. The default is `true`. On a host narrower than 768 px the panel starts collapsed unless the user has already shown or hidden it.

The View tab Show group also has a Thumbnails toggle. That item needs the `Toolbar` module and `enableToolbar`.

```html
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <title>Syncfusion TypeScript PPTX Editor</title>
    <!-- Add your style references here -->
</head>
<body>
    <!-- Element that renders the PPTX Editor -->
    <div id='pptxEditor'></div>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>
```

```ts
import { PptxEditor, ThumbnailView, Toolbar } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(ThumbnailView, Toolbar);

let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx',
    enableThumbnail: true,
    thumbnailPanelVisible: true,
    enableToolbar: true
});
pptxEditor.appendTo('#pptxEditor');
```

To turn the feature off, set `enableThumbnail` to `false` and do not inject `ThumbnailView`. Without the module, the thumbnail panel is not available.

## Size and scrollbar

`thumbnailPanelWidth` sets the panel width in CSS pixels. The value is clamped to 120-240. The default is 184. A value outside the range is clamped. A non-numeric value is ignored and the width stays at the default.

The resize handle on the panel edge changes the same width. Arrow keys on the handle also resize it. The width follows the right-to-left setting when `enableRtl` is `true`.

The thumbnail list scrolls vertically when the slides do not fit in the panel. The scrollbar is part of the list. It is not a separate module, and there is no property to show or hide it. Widening the panel makes each preview larger. The preview height follows the slide aspect ratio.

```html
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <title>Syncfusion TypeScript PPTX Editor</title>
    <!-- Add your style references here -->
</head>
<body>
    <!-- Element that renders the PPTX Editor -->
    <div id='pptxEditor'></div>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>
```

```ts
import { PptxEditor, ThumbnailView } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(ThumbnailView);

let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx',
    enableThumbnail: true,
    thumbnailPanelWidth: 200
});
pptxEditor.appendTo('#pptxEditor');
```
