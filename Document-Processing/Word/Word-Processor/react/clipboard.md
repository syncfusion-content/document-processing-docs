---
layout: post
title: Clipboard in React DOCX Editor | Syncfusion
description: The clipboard support in React DOCX Editor provides copy, cut, paste, and local paste operations for efficient content management.
control: Clipboard
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Clipboard in React DOCX Editor

[React DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/react-docx-editor) (Document Editor) takes advantage of the system clipboard and allows you to copy or move portions of the document to the clipboard in HTML format, so that it can be pasted into any application that supports clipboard operations.

## Copy

Copy a portion of the document to the system clipboard using the built-in context menu of the DOCX Editor. You can also do it programmatically using the following sample code.

```ts
documentEditor.selection.copy();
```

## Cut

Cut a portion of the document to the system clipboard using the built-in context menu of the DOCX Editor. You can also do it programmatically using the following sample code.

```ts
documentEditor.editor.cut();
```

## Paste

Content can be pasted into the DOCX Editor in the following ways:

* **Ctrl + V:** Press the keyboard shortcut.
* **Context menu:** Right-click in the DOCX Editor and select **Paste**.
* **Ribbon:** In the Document Editor Container, select **Paste** on the **Home** tab, next to the clipboard icon. Use the dropdown to choose **Keep Source Formatting**, **Match Destination Formatting**, or **Text Only**.
* **API:** Call `paste()` without arguments to insert the system clipboard content at the cursor. Refer to the following sample code.

```ts
documentEditor.editor.paste();
```

![Paste option in the ribbon toolbar](images/ribbon-paste-option.png)

### Paste options in context menu

The DOCX Editor provides a Paste option in the context menu. Right-click in the DOCX Editor and select **Paste** to insert content from the clipboard at the cursor.

N> Firefox and Safari do not support pasting from the context menu.

If the Paste option does not insert content in the browsers due to above limtiations, use the following keyboard shortcuts instead:

* Cut: Ctrl + X
* Copy: Ctrl + C
* Paste: Ctrl + V

### Local paste (copy/paste within control)

DOCX Editor exposes an API to enable local paste within the control. When enabled, the following occurs:
* Selected contents will be stored to an internal clipboard as SFDT in addition to the system clipboard.
* Clipboard paste will be overridden, and the internally stored data (SFDT data) that has formatted text will be pasted using the `paste()` API in the DOCX Editor.

#### Enable Local Paste

Refer to the following sample code.

```ts
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import {
  DocumentEditorComponent,
  SfdtExport,
  Selection,
  Editor,
} from '@syncfusion/ej2-react-documenteditor';

//Inject required modules.
DocumentEditorComponent.Inject(Selection, Editor);

function App() {
  let documenteditor;
  React.useEffect(() => {
    //Enable document editor local paste option.
    documenteditor.enableLocalPaste = true;
  }, []);
  return (
    <div>
      <DocumentEditorComponent
        id="container"
        ref={(scope) => {
          documenteditor = scope;
        }}
        isReadOnly={false}
        enableSelection={true}
        enableEditor={true}
      />
    </div>
  );
}
export default App;
const root = createRoot(document.getElementById('sample')!);
root.render(<App />);
```

By default, **enableLocalPaste** is false.
When local paste is enabled for a DOCX Editor instance, you can paste contents programmatically if the internal clipboard has stored data during last copy operation. Refer to the following sample code.

```ts
documentEditor.editor.paste();
```

|Enable Local Paste |Paste behavior details|
|--------------------------|----------------------|
|True |Allows to paste content that is copied from the same DOCX Editor component alone and prevents pasting content from system clipboard. Hence the content copied from outside DOCX Editor component can’t be pasted.<br>You can copy and paste content within the DOCX Editor component using the API and context menu options.|
|False|Allows to paste content from system clipboard. Hence the content copied from both the DOCX Editor component and outside can be pasted.<br>Firefox and Safari do not support pasting from the system clipboard using the API and context menu options. In these browsers, use the keyboard shortcut Ctrl + V instead.|

N>
* Keyboard shortcut for pasting will work properly in both cases.
* Copying content from the DOCX Editor component and pasting outside will work properly in both cases.

## Paste with formatting

DOCX Editor provides support to paste the system clipboard data with formatting. To enable clipboard paste with formatting options, set the `enableLocalPaste` property in the DOCX Editor to `false` and use the `Syncfusion.EJ2.WordEditor.AspNet.Core` .NET Standard library for the ASP.NET Core web API service implementation. This library helps you to paste the system clipboard data with formatting. For details on setting up the web API service, refer to the [web services overview](./web-services-overview).

You can paste your system clipboard data in the following ways:

* **Keep Source Formatting:** This option retains the character styles and direct formatting applied to the copied text. Direct formatting includes characteristics such as font size, italics, or other formatting that is not included in the paragraph style.
* **Match Destination Formatting:** This option discards most of the formatting applied directly to the copied text, but it retains the formatting applied for emphasis, such as bold and italic when it is applied to only a portion of the selection. The text takes on the style characteristics of the paragraph where it is pasted. The text also takes on any direct formatting or character style properties of text that immediately precedes the cursor when the text is pasted.
* **Text Only:** This option discards all formatting and non-text elements such as pictures or tables. The text takes on the style characteristics of the paragraph where it is pasted and takes on any direct formatting or character style properties of text that immediately precedes the cursor when the text is pasted. Graphical elements are discarded, and tables are converted to a series of paragraphs.

This paste option appears as follows.

![Image](images/paste.png)

N> When you paste content from an external source into the DOCX Editor, some formatting or elements may not appear as expected because certain elements are not supported. Refer [here](./unsupported-features) to learn more about unsupported elements.

## See Also

* [Feature modules](./feature-module)
* [Keyboard shortcuts](./keyboard-shortcut#clipboard)
