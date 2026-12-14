---
layout: post
title: Convert Word to PDF in an Angular app | Syncfusion
description: Learn how to convert a Word document to PDF in an Angular app with the Syncfusion JavaScript Word Library, without Microsoft Word.
platform: document-processing
control: Word
documentation: ug
keywords: angular word to pdf, docx to pdf angular, ej2 docx renderer, javascript word library
canonical_url: https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-angular
---

# Convert Word to PDF in an Angular app

The JavaScript Word Library converts Word documents to PDF in the browser. The `DocxRenderer` class opens a document, lays out its pages, and exports them as a PDF `Blob`. No server-side processing is required.

## Prerequisites

- Angular 20 or later.
- Node.js 18 or later.
- npm 9 or later, or Yarn 1.22 or later.
- Visual Studio Code or another code editor.
- A supported browser such as the latest versions of Microsoft Edge, Google Chrome, or Mozilla Firefox.

## Create an Angular Project

```bash
npm install -g @angular/cli
ng new word-to-pdf-angular
cd word-to-pdf-angular
```

The files that you edit are:

```text
word-to-pdf-angular/
└── src/
    └── app/
        ├── app.html
        └── app.ts
```

## Install the Packages

```bash
npm install @syncfusion/ej2-docx-renderer @syncfusion/ej2-file-utils --save
```

## License Registration

If your project requires a Syncfusion license, add the following code to `src/main.ts`:

```ts
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Convert Word to PDF

Step 1: Add a file input to `src/app/app.html`.

{% tabs %}
{% highlight html tabtitle="app.html" %}
<input type="file" #fileInput accept=".docx,.docm,.dotx,.dotm,.html" />
<button id="convertButton" (click)="convert(fileInput)">Convert to PDF</button>
{% endhighlight %}
{% endtabs %}

Step 2: Replace the contents of `src/app/app.ts` with the following code. The component loads the fonts when it is created and converts the selected file when you click the button.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
import { Component } from '@angular/core';
import { FontManager, Save } from '@syncfusion/ej2-file-utils';
import { DocxRenderer } from '@syncfusion/ej2-docx-renderer';

const FONTS_BASE_URL: string = 'https://document.syncfusion.com/content/document-editor-resources/Fonts/';

// Core fonts. Add more font files from the same URL when your documents use other fonts.
const FONT_FILES: string[] = ['arial.ttf', 'arialbd.ttf', 'arialbi.ttf', 'ariali.ttf', 'calibri.ttf', 'calibrib.ttf',
  'calibrii.ttf', 'calibriz.ttf', 'times.ttf', 'timesbd.ttf', 'timesbi.ttf', 'timesi.ttf',
  'verdana.ttf', 'verdanab.ttf', 'verdanai.ttf', 'verdanaz.ttf', 'segoeui.ttf', 'symbol.ttf'];

// Downloads a font file and returns it as a Base64 string, or null when the download fails.
async function fontToBase64(fontPath: string): Promise<string | null> {
  try {
    const response: Response = await fetch(fontPath);
    if (!response.ok) {
      console.warn('Font fetch failed:', fontPath, response.status);
      return null;
    }
    const blob: Blob = await response.blob();
    return await new Promise<string | null>((resolve, reject) => {
      const reader: FileReader = new FileReader();
      reader.onloadend = () => {
        const result: string = reader.result as string;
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

@Component({
  selector: 'app-root',
  templateUrl: './app.html'
})
export class App {
  private docxRenderer: DocxRenderer = new DocxRenderer();

  constructor() {
    this.loadFonts();
  }

  // Downloads the fonts and registers them with the renderer.
  private async loadFonts(): Promise<void> {
    const fonts: (string | null)[] = await Promise.all(FONT_FILES.map((name: string) => fontToBase64(FONTS_BASE_URL + name)));
    FontManager.registerFonts(fonts.filter((font: string | null): font is string => !!font));
  }

  async convert(fileInput: HTMLInputElement): Promise<void> {
    if (!fileInput.files || fileInput.files.length === 0) {
      return;
    }
    try {
      // Open the file. The renderer detects DOCX or HTML from the content.
      await this.docxRenderer.open(fileInput.files[0]);
      // Export the rendered pages as a PDF and download it.
      const blob: Blob = await this.docxRenderer.exportAsPdfBlob();
      Save.save('Output.pdf', blob as any);
    } catch (error) {
      console.error('Failed to convert the file:', error);
    }
  }
}
{% endhighlight %}
{% endtabs %}

N> If your project uses a different root component class name or selector, keep your existing `@Component` metadata and copy only the members of the class.

## Code Explanation

- `FontManager.registerFonts(fonts)` registers the fonts that the renderer uses to measure text and embed glyphs in the PDF. Unregistered fonts are replaced, which can change the page layout.
- The template reference `#fileInput` is passed to `convert` when you click the button.
- `open(file)` reads the file and lays out the pages. `exportAsPdfBlob()` returns the PDF as a `Blob`, and `Save.save` downloads it.

N> The TypeScript guide lists the complete set of font files. See [Convert Word to PDF in a TypeScript app](https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-typescript).

## Run the Application

```bash
ng serve --open
```

Choose a Word document and click **Convert to PDF**. The browser downloads `Output.pdf`.

## Troubleshooting

| Problem | Cause | Resolution |
|---|---|---|
| `Cannot find module '@syncfusion/ej2-docx-renderer'` | The package is not installed | Run the `npm install` command in this guide |
| The PDF text uses different fonts | The fonts were not loaded | Check the console for `Font fetch failed` messages |
| `Failed to convert the file` in the console | The file is not a supported Word or HTML file | Select a `.docx`, `.docm`, `.dotx`, `.dotm`, or `.html` file |
| Errors during server-side rendering | The renderer needs browser APIs | Run the conversion only in the browser, for example from an event handler |

## See Also

- [JavaScript Word Library documentation](https://help.syncfusion.com/document-processing/word/word-library/javascript/overview)
- [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview)
