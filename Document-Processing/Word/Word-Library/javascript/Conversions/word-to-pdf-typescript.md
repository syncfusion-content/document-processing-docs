---
layout: post
title: Convert Word to PDF in a TypeScript app | Syncfusion
description: Learn how to convert a Word document to PDF in a TypeScript app with the Syncfusion JavaScript Word Library, without Microsoft Word.
platform: document-processing
control: Word
documentation: ug
keywords: typescript word to pdf, docx to pdf typescript, ej2 docx renderer, javascript word library
canonical_url: https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-typescript
---

# Convert Word to PDF in a TypeScript app

The JavaScript Word Library converts Word documents to PDF in the browser. The `DocxRenderer` class opens a document, lays out its pages, and exports them as a PDF `Blob`. No server-side processing is required.

This guide builds a TypeScript page that lets you select a Word document and downloads the converted PDF.

## Prerequisites

- Node.js 18 or later.
- npm 9 or later, or Yarn 1.22 or later.
- TypeScript 4.5 or later.
- Visual Studio Code or another code editor.
- A supported browser such as the latest versions of Microsoft Edge, Google Chrome, or Mozilla Firefox.

To verify your Node.js and npm versions, run:

```bash
node --version
npm --version
```

## Project Setup

Create a project folder and install TypeScript and the Vite dev server:

```bash
mkdir word-to-pdf-typescript
cd word-to-pdf-typescript
npm init -y
npm install typescript vite --save-dev
npx tsc --init
```

Use the following minimal `tsconfig.json` settings:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "lib": ["DOM", "ES2020"],
    "strict": true,
    "moduleResolution": "bundler"
  }
}
```

Add the following scripts to `package.json`:

```json
{
  "scripts": {
    "start": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

## Install the Packages

The converter uses `@syncfusion/ej2-docx-renderer` for rendering and `@syncfusion/ej2-file-utils` for font registration and file download.

```bash
npm install @syncfusion/ej2-docx-renderer @syncfusion/ej2-file-utils --save
```

## License Registration

If your project requires a Syncfusion license, register the key at the top of `src/index.ts`:

```ts
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Create the Page

Create `index.html` in the project root. The file input selects the Word document, and the script tag loads `src/index.ts`.

{% tabs %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html>
<head>
    <title>Word to PDF</title>
</head>
<body>
    <input type="file" id="file-upload" accept=".docx,.docm,.dotx,.dotm,.html" />
    <button id="convertButton">Convert to PDF</button>

    <script type="module" src="/src/index.ts"></script>
</body>
</html>
{% endhighlight %}
{% endtabs %}

## Convert Word to PDF

Create a `src` folder and add `index.ts` with the following code.

{% tabs %}
{% highlight ts tabtitle="src/index.ts" %}
import { FontManager, Save } from '@syncfusion/ej2-file-utils';
import { DocxRenderer } from '@syncfusion/ej2-docx-renderer';

// Renderer instance shared by the page.
const docxRenderer: DocxRenderer = new DocxRenderer();

const FONTS_BASE_URL: string = 'https://document.syncfusion.com/content/document-editor-resources/Fonts/';

const FONT_FILES: string[] = [ 'Aptos.ttf', 'Aptos-Black.ttf', 'Aptos-Black-Italic.ttf', 'Aptos-Bold.ttf', 'Aptos-Bold-Italic.ttf',
    'Aptos-Display.ttf', 'Aptos-Display-Bold.ttf', 'Aptos-Display-Bold-Italic.ttf', 'Aptos-Display-Italic.ttf', 'Aptos-ExtraBold.ttf',
    'Aptos-ExtraBold-Italic.ttf', 'Aptos-Italic.ttf', 'Aptos-Light.ttf', 'Aptos-Light-Italic.ttf', 'Aptos-Mono.ttf', 'Aptos-Mono-Bold.ttf',
    'Aptos-Mono-Bold-Italic.ttf', 'Aptos-Mono-Italic.ttf', 'Aptos-Narrow.ttf', 'Aptos-Narrow-Bold.ttf', 'Aptos-Narrow-Bold-Italic.ttf',
    'Aptos-Narrow-Italic.ttf', 'Aptos-SemiBold.ttf', 'Aptos-SemiBold-Italic.ttf', 'Aptos-Serif.ttf', 'Aptos-Serif-Bold.ttf',
    'Aptos-Serif-Bold-Italic.ttf', 'Aptos-Serif-Italic.ttf', 'arial.ttf', 'arialbd.ttf', 'arialbi.ttf', 'ariali.ttf', 'Batang-Regular.ttf',
    'BKANT.TTF', 'calibri.ttf', 'calibrib.ttf', 'calibrii.ttf', 'calibril.ttf', 'calibrili.ttf', 'calibriz.ttf', 'cambriab.ttf',
    'cambriai.ttf', 'cambriaz.ttf', 'comic.ttf', 'comicbd.ttf', 'comici.ttf', 'comicz.ttf', 'micross.ttf', 'MTCORSVA.TTF', 'segoeui.ttf',
    'segoeuib.ttf', 'segoeuii.ttf', 'segoeuil.ttf', 'segoeuisl.ttf', 'segoeuiz.ttf', 'symbol.ttf', 'times.ttf', 'timesbd.ttf',
    'timesbi.ttf', 'timesi.ttf', 'verdana.ttf', 'verdanab.ttf', 'verdanai.ttf', 'verdanaz.ttf', 'wingding.ttf' ];

// Downloads a font file and returns it as a Base64 string, or null when the download fails.
async function fontToBase64(fontPath: string): Promise<string | null> {
    try {
        const response: Response = await fetch(fontPath);
        if (!response.ok) {
            console.warn('Font fetch failed:', fontPath, response.status);
            return null;
        }
        const blob: Blob = await response.blob();
        return await new Promise((resolve: (value: string | null) => void, reject: (reason?: any) => void) => {
            const reader: FileReader = new FileReader();
            reader.onloadend = () => {
                const result: string = reader.result as string;
                if (!result || result.indexOf(',') < 0) {
                    resolve(null);
                    return;
                }
                resolve(result.split(',')[1]);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
    } catch (e) {
        console.warn('Font load error:', fontPath, e);
        return null;
    }
}

// Downloads the fonts with a limited number of parallel requests and registers them with the renderer.
async function loadFonts(): Promise<void> {
    const concurrency: number = 8;
    const base64Fonts: string[] = [];
    let index: number = 0;
    async function worker(): Promise<void> {
        while (index < FONT_FILES.length) {
            const current: number = index++;
            const base64: string | null = await fontToBase64(FONTS_BASE_URL + FONT_FILES[current]);
            if (base64) {
                base64Fonts.push(base64);
            }
        }
    }
    const workers: Promise<void>[] = [];
    for (let i: number = 0; i < concurrency; i++) {
        workers.push(worker());
    }
    await Promise.all(workers);
    FontManager.registerFonts(base64Fonts);
    console.log('Registered fonts (' + FontManager.registeredFontNames().length + '):', FontManager.registeredFontNames());
}
loadFonts();

const fileUpload: HTMLInputElement = document.getElementById('file-upload') as HTMLInputElement;
const convertButton: HTMLButtonElement = document.getElementById('convertButton') as HTMLButtonElement;
if (convertButton) {
    convertButton.addEventListener('click', function(): void {
        if (fileUpload.files && fileUpload.files.length > 0) {
            const file: File = fileUpload.files[0];
            // Open the selected file. The renderer detects the format from the content: DOCX (ZIP package) or SFDT (JSON text).
            // The document is laid out and rendered before the promise resolves.
            docxRenderer.open(file).then((): void => {
                // Export the rendered pages as a PDF and download it.
                docxRenderer.exportAsPdfBlob().then((blob: Blob): void => {
                    Save.save('Output.pdf', blob as any);
                });
            }).catch((error: unknown): void => {
                console.error('Failed to open the file:', error);
            });
        }
    });
}
{% endhighlight %}
{% endtabs %}

## Code Explanation

- `FontManager.registerFonts(base64Fonts)` registers the fonts that the renderer uses to measure text and embed glyphs in the PDF. Fonts that are not registered are replaced, which can change the page layout.
- `loadFonts()` downloads the font files from the Syncfusion font resource URL with eight parallel requests and registers them.
- The click handler of `convertButton` reads the file selected in `file-upload` and starts the conversion.
- `docxRenderer.open(file)` reads the selected file, detects whether it is DOCX or SFDT, and lays out the pages. The promise resolves after layout finishes.
- `docxRenderer.exportAsPdfBlob()` renders the laid-out pages into a PDF and returns a `Blob`.
- `Save.save('Output.pdf', blob)` downloads the PDF to the browser's default downloads folder.

N> Wait until fonts finish loading before you click **Convert to PDF**. If you convert earlier, the PDF uses fallback fonts.

## Project Structure

```text
word-to-pdf-typescript/
├── src/
│   └── index.ts
├── index.html
└── package.json
```

## Run the Application

```bash
npm start
```

Vite serves the application at `http://localhost:5173`. Open the URL, choose a Word document, and click **Convert to PDF**. The browser downloads `Output.pdf`.

## Troubleshooting

| Problem | Cause | Resolution |
|---|---|---|
| `Cannot find module '@syncfusion/ej2-docx-renderer'` | The package is not installed | Run `npm install @syncfusion/ej2-docx-renderer @syncfusion/ej2-file-utils --save` |
| The PDF text uses different fonts | The fonts were not loaded or registered | Check the browser console for `Font fetch failed` messages and confirm the font URL is reachable |
| `Failed to open the file` in the console | The file is not a supported Word or SFDT file | Select a `.docx`, `.docm`, `.dotx`, `.dotm`, or `.html` file |
| Nothing happens after clicking the button | No file is selected, or an element ID does not match | Select a file, and confirm the IDs are `file-upload` and `convertButton` |

## See Also

- [JavaScript Word Library documentation](https://help.syncfusion.com/document-processing/word/word-library/javascript/overview)
- [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview)
