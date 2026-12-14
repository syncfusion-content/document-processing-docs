---
layout: post
title: Convert Word to PDF in a Vue app | Syncfusion
description: Learn how to convert a Word document to PDF in a Vue app with the Syncfusion JavaScript Word Library, without Microsoft Word.
platform: document-processing
control: Word
documentation: ug
keywords: vue word to pdf, docx to pdf vue, ej2 docx renderer, javascript word library
canonical_url: https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-vue
---

# Convert Word to PDF in a Vue app

The JavaScript Word Library converts Word documents to PDF in the browser. The `DocxRenderer` class opens a document, lays out its pages, and exports them as a PDF `Blob`. No server-side processing is required.

## Prerequisites

- Node.js 18 or later.
- npm 9 or later, or Yarn 1.22 or later.
- Vue 3.
- Visual Studio Code or another code editor.
- A supported browser such as the latest versions of Microsoft Edge, Google Chrome, or Mozilla Firefox.

## Create a Vue Project

```bash
npm create vue@latest word-to-pdf-vue
cd word-to-pdf-vue
npm install
```

Choose the default options when prompted.

## Install the Packages

```bash
npm install @syncfusion/ej2-docx-renderer @syncfusion/ej2-file-utils --save
```

## License Registration

If your project requires a Syncfusion license, add the following code at the top of the `<script setup>` block in `src/App.vue`:

```js
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Convert Word to PDF

Replace the contents of `src/App.vue` with the following code.

{% tabs %}
{% highlight html tabtitle="App.vue" %}
<script setup>
import { onMounted, ref } from 'vue';
import { FontManager, Save } from '@syncfusion/ej2-file-utils';
import { DocxRenderer } from '@syncfusion/ej2-docx-renderer';

const docxRenderer = new DocxRenderer();

const FONTS_BASE_URL = 'https://document.syncfusion.com/content/document-editor-resources/Fonts/';

// Core fonts. Add more font files from the same URL when your documents use other fonts.
const FONT_FILES = ['arial.ttf', 'arialbd.ttf', 'arialbi.ttf', 'ariali.ttf', 'calibri.ttf', 'calibrib.ttf',
  'calibrii.ttf', 'calibriz.ttf', 'times.ttf', 'timesbd.ttf', 'timesbi.ttf', 'timesi.ttf',
  'verdana.ttf', 'verdanab.ttf', 'verdanai.ttf', 'verdanaz.ttf', 'segoeui.ttf', 'symbol.ttf'];

// Downloads a font file and returns it as a Base64 string, or null when the download fails.
async function fontToBase64(fontPath) {
  try {
    const response = await fetch(fontPath);
    if (!response.ok) {
      console.warn('Font fetch failed:', fontPath, response.status);
      return null;
    }
    const blob = await response.blob();
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result;
        resolve(result && result.indexOf(',') >= 0 ? result.split(',')[1] : null);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    console.warn('Font load error:', fontPath, e);
    return null;
  }
}

// Downloads the fonts and registers them with the renderer.
async function loadFonts() {
  const fonts = await Promise.all(FONT_FILES.map((name) => fontToBase64(FONTS_BASE_URL + name)));
  FontManager.registerFonts(fonts.filter((font) => font));
}

onMounted(loadFonts);

const fileInput = ref(null);

async function convert() {
  const file = fileInput.value.files && fileInput.value.files[0];
  if (!file) {
    return;
  }
  try {
    // Open the file. The renderer detects DOCX or SFDT from the content.
    await docxRenderer.open(file);
    // Export the rendered pages as a PDF and download it.
    const blob = await docxRenderer.exportAsPdfBlob();
    Save.save('demo.pdf', blob);
  } catch (error) {
    console.error('Failed to convert the file:', error);
  }
}
</script>

<template>
  <div id="app">
    <input type="file" ref="fileInput" accept=".docx,.docm,.dotx,.dotm,.sfdt" />
    <button id="convertButton" @click="convert">Convert to PDF</button>
  </div>
</template>
{% endhighlight %}
{% endtabs %}

## Code Explanation

- `FontManager.registerFonts(fonts)` registers the fonts that the renderer uses to measure text and embed glyphs in the PDF. Unregistered fonts are replaced, which can change the page layout.
- `ref="fileInput"` and `fileInput.value` give the button's click handler access to the selected file.
- `onMounted(loadFonts)` loads the fonts once, after the component is mounted.
- `open(file)` reads the file and lays out the pages. `exportAsPdfBlob()` returns the PDF as a `Blob`, and `Save.save` downloads it.

N> The TypeScript guide lists the complete set of font files. See [Convert Word to PDF in a TypeScript app](https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-typescript).

## Run the Application

```bash
npm run dev
```

Vite serves the application at `http://localhost:5173`. Choose a Word document and click **Convert to PDF**. The browser downloads `demo.pdf`.

## Troubleshooting

| Problem | Cause | Resolution |
|---|---|---|
| `Failed to resolve import "@syncfusion/ej2-docx-renderer"` | The package is not installed | Run the `npm install` command in this guide |
| The PDF text uses different fonts | The fonts were not loaded | Check the console for `Font fetch failed` messages |
| `Failed to convert the file` in the console | The file is not a supported Word or SFDT file | Select a `.docx`, `.docm`, `.dotx`, `.dotm`, or `.sfdt` file |

## See Also

- [JavaScript Word Library documentation](https://help.syncfusion.com/document-processing/word/word-library/javascript/overview)
- [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview)
