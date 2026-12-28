---
title: About Syncfusion JavaScript Word to PDF Conversion | Syncfusion
description: Learn about converting Word documents to PDF in the browser with the Syncfusion JavaScript Word Library, and find the getting started guide for your framework.
platform: document-processing
control: Word
documentation: UG
canonical_url: https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/overview
---

# About Syncfusion JavaScript Word to PDF Conversion

The Syncfusion JavaScript Word Library converts Word documents to PDF in the browser and Node.js, without Microsoft Word. The `DocxRenderer` class opens a document, lays out its pages, and exports them as a PDF `Blob`. The conversion runs on the client, so the document does not need to be uploaded to a server.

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
| JavaScript (CDN) | [Convert Word to PDF in a JavaScript app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-javascript) |
| TypeScript | [Convert Word to PDF in a TypeScript app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-typescript) |
| React | [Convert Word to PDF in a React app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-react) |
| Angular | [Convert Word to PDF in an Angular app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-angular) |
| Vue | [Convert Word to PDF in a Vue app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-vue) |
| Node.js | [Convert Word to PDF in a Node.js app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-node-js) |

## Key Features

* Convert DOCX, DOCM, DOTX, DOTM, and HTML documents to PDF.
* Detect the input format from the file content, so the same call opens every supported format.
* Register custom fonts with `FontManager.registerFonts` to keep the layout of the original document.
* Download the PDF with `Save.save`, or use the returned `Blob` to preview or upload it.

## Font Manager

The `FontManager` class in `@syncfusion/ej2-file-utils` registers the fonts that the renderer uses to measure text and embed glyphs in the PDF. The renderer cannot read fonts that are installed on the device, so register every font that your documents use. Unregistered fonts are replaced with a fallback font, which can change the page layout.

To register fonts:

1. Download each font file (`.ttf`) with `fetch`. For example, the core fonts are available at `https://document.syncfusion.com/content/document-editor-resources/Fonts/`. You can also host your own font files.
2. Convert each file to a Base64 string.
3. Pass the Base64 strings to `FontManager.registerFonts`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { FontManager } from '@syncfusion/ej2-file-utils';

// Downloads a font file and returns it as a Base64 string.
async function fontToBase64(fontPath: string): Promise<string> {
  const response: Response = await fetch(fontPath);
  const blob: Blob = await response.blob();
  return new Promise((resolve: (value: string) => void, reject: (reason?: any) => void) => {
    const reader: FileReader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

const baseUrl: string = 'https://document.syncfusion.com/content/document-editor-resources/Fonts/';
const fontFiles: string[] = ['arial.ttf', 'arialbd.ttf', 'calibri.ttf', 'times.ttf'];

const fonts: string[] = await Promise.all(fontFiles.map((name: string) => fontToBase64(baseUrl + name)));
FontManager.registerFonts(fonts);

// Lists the font names that are registered.
console.log(FontManager.registeredFontNames());
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
var FontManager = ej.fileutils.FontManager;

// Downloads a font file and returns it as a Base64 string.
function fontToBase64(fontPath) {
    return fetch(fontPath).then(function (response) {
        return response.blob();
    }).then(function (blob) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();
            reader.onloadend = function () {
                resolve(reader.result.split(',')[1]);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    });
}

var baseUrl = 'https://document.syncfusion.com/content/document-editor-resources/Fonts/';
var fontFiles = ['arial.ttf', 'arialbd.ttf', 'calibri.ttf', 'times.ttf'];

Promise.all(fontFiles.map(function (name) {
    return fontToBase64(baseUrl + name);
})).then(function (fonts) {
    FontManager.registerFonts(fonts);
    // Lists the font names that are registered.
    console.log(FontManager.registeredFontNames());
});
{% endhighlight %}
{% endtabs %}

N> Register the fonts once, before you call `docxRenderer.open`. Add more font files when your documents use other fonts. For the complete list of core font files and a version that limits parallel downloads, see [Convert Word to PDF in a TypeScript app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-typescript).

## How the Conversion Works

1. `FontManager.registerFonts` registers the fonts as Base64 strings.
2. `docxRenderer.open(file)` reads the file and lays out the pages. The promise resolves after layout finishes.
3. `docxRenderer.exportAsPdfBlob()` renders the pages into a PDF and returns a `Blob`.
4. `Save.save('demo.pdf', blob)` downloads the PDF.

N> Wait until the fonts finish loading before you convert a document. If you convert earlier, the PDF uses fallback fonts.
