---
title: About Syncfusion JavaScript Word to PDF Conversion | Syncfusion
description: Learn about converting Word documents to PDF in the browser with the Syncfusion JavaScript Word Library, and find the getting started guide for your framework.
platform: document-processing
control: Word
documentation: UG
canonical_url: https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/overview
---

# About Syncfusion JavaScript Word to PDF Conversion

The [Syncfusion JavaScript Word Library](https://www.syncfusion.com/document-processing/word-framework/javascript) converts Word documents to PDF in the browser, without Microsoft Word. The `DocxRenderer` class opens a document, lays out its pages, and exports them as a PDF `Blob`. The conversion runs on the client, so the document does not need to be uploaded to a server.

## Prerequisites

Before converting a Word document to PDF, make sure the following are in place:

1. Install the required packages, or load the `ej2.min.js` script from the Syncfusion CDN.
   - `@syncfusion/ej2-docx-renderer` renders the document and exports the PDF.
   - `@syncfusion/ej2-file-utils` registers fonts and downloads the file.
2. Register your Syncfusion license in the application. For more information, see [Licensing overview](https://help.syncfusion.com/document-processing/licensing/overview).
3. Register the fonts that your documents use. The renderer measures text and embeds glyphs with registered fonts. Unregistered fonts are replaced, which can change the page layout.
4. Add the required imports to your code file:

```ts
import { FontManager, Save } from '@syncfusion/ej2-file-utils';
import { DocxRenderer } from '@syncfusion/ej2-docx-renderer';
```

## Supported Platforms

The conversion runs in the browser. Use the guide for your framework:

| Platform | Guide |
|---|---|
| JavaScript (CDN) | [Convert Word to PDF in a JavaScript app](https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-javascript) |
| TypeScript | [Convert Word to PDF in a TypeScript app](https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-typescript) |
| React | [Convert Word to PDF in a React app](https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-react) |
| Angular | [Convert Word to PDF in an Angular app](https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-angular) |
| Vue | [Convert Word to PDF in a Vue app](https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-vue) |
| Node.js | [Convert Word to PDF in a Node.js app](https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-node-js) |

## Key Features

* Convert DOCX, DOCM, DOTX, DOTM, and SFDT documents to PDF.
* Detect the input format from the file content, so the same call opens every supported format.
* Register custom fonts with `FontManager.registerFonts` to keep the layout of the original document.
* Download the PDF with `Save.save`, or use the returned `Blob` to preview or upload it.

## How the Conversion Works

1. `FontManager.registerFonts` registers the fonts as Base64 strings.
2. `docxRenderer.open(file)` reads the file and lays out the pages. The promise resolves after layout finishes.
3. `docxRenderer.exportAsPdfBlob()` renders the pages into a PDF and returns a `Blob`.
4. `Save.save('demo.pdf', blob)` downloads the PDF.

N> Wait until the fonts finish loading before you convert a document. If you convert earlier, the PDF uses fallback fonts.
