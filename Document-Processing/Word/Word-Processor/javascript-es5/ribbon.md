---
layout: post
title: Ribbon in JavaScript DOCX Editor | Syncfusion
description: Ribbon in JavaScript DOCX Editor provides a tabbed command interface to access editing tools and manage document content efficiently.
platform: document-processing
control: Ribbon
documentation: ug
domainurl: ##DomainURL##
---

# Ribbon in JavaScript DOCX Editor

The [JavaScript DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/javascript-docx-editor) (Document Editor) provides a modern Ribbon interface similar to Microsoft Word's interface. This Ribbon UI provides an efficient and intuitive way to access editing features, organizing commands within well-structured tabs and groups to enhance your document editing experience. Additionally, the Ribbon interface supports contextual tabs. Contextual tabs appear only when certain elements, such as tables, images, or headers/footers, are selected in the document.

You can switch between the classic **Toolbar** and the new **Ribbon** UI, and you can also choose between **Classic** and **Simplified** ribbon layouts.

## Enable Ribbon Mode

To enable Ribbon in the DOCX Editor, use the [`toolbarMode`](https://ej2.syncfusion.com/javascript/documentation/api/document-editor-container#toolbarmode) property of `DocumentEditorContainer`. The available toolbar modes are:

- **'Toolbar'** - The traditional toolbar UI.
- **'Ribbon'** - The Ribbon UI, which provides a tabbed interface with grouped commands.

By default, `toolbarMode` is `Toolbar`.

The following code shows how to enable the `Ribbon` in the DOCX Editor.

```js

import { DocumentEditorContainer, Ribbon } from '@syncfusion/ej2-documenteditor';

var documenteditorContainer = new ej.documenteditor.DocumentEditorContainer({ enableToolbar: true, 
toolbarMode: 'Ribbon', // Options: 'Ribbon' or 'Toolbar'
height: '590px' });
ej.documenteditor.DocumentEditorContainer.Inject(ej.documenteditor.Ribbon);
documenteditorContainer.serviceUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
//DocumentEditorContainer control rendering starts
documenteditorContainer.appendTo('#DocumentEditor');
```

## Ribbon Layouts

DOCX Editor provides two different Ribbon layouts:

- **Classic**: A traditional Office-like ribbon with detailed grouping and larger icons
- **Simplified**: A more compact ribbon design with streamlined controls

By default, `ribbonLayout` is set to `Simplified`. 

### Classic Ribbon

The Classic Ribbon displays commands in labeled groups, providing greater command visibility and quick access to document editing features.

![Classic Ribbon](images/classic-ribbon.png)

### Simplified Ribbon

The Simplified Ribbon reduces ribbon height and organizes items and groups into a single row, creating a more compact interface, providing more room for the document.

![Simplified Ribbon](images/simplified-ribbon.png)

### Ribbon Layout Comparison

| Classic Ribbon | Simplified Ribbon |
|----------------|-------------------|
| Grouped commands with section labels. | Compact single-row command layout. |
| Higher command visibility. | More document workspace. |
| Best for advanced editing. | Best for focused editing. |

### Choose a Layout

| Scenario | Recommended Layout |
|-----------|-------------------|
| Advanced editing and formatting | Classic |
| Reading and reviewing documents | Simplified |
| Maximum command visibility | Classic |
| Maximum document workspace | Simplified |

The following code shows how to configure the ribbon layout in the DOCX Editor:

```ts

import { DocumentEditorContainer, Ribbon } from '@syncfusion/ej2-documenteditor';

var documenteditorContainer = new ej.documenteditor.DocumentEditorContainer({ enableToolbar: true, 
toolbarMode: 'Ribbon', // Options: 'Ribbon' or 'Toolbar'
ribbonLayout: 'Classic', // Options: 'Simplified' or 'Classic'
height: '590px' });
ej.documenteditor.DocumentEditorContainer.Inject(ej.documenteditor.Ribbon);
documenteditorContainer.serviceUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
//DocumentEditorContainer control rendering starts
documenteditorContainer.appendTo('#DocumentEditor');
```

## See Also

* [How to customize the ribbon](./how-to/customize-ribbon)
