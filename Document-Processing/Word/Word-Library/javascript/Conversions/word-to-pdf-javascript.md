---
layout: post
title: Convert Word to PDF in a JavaScript app | Syncfusion
description: Learn how to convert a Word document to PDF in a JavaScript app with the Syncfusion JavaScript Word Library and the CDN scripts, without Microsoft Word.
platform: document-processing
control: Word
documentation: ug
keywords: javascript word to pdf, html to pdf javascript, ej2 docx renderer, cdn
canonical_url: https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-javascript
---

# Convert Word to PDF in a JavaScript app

The JavaScript Word Library converts Word documents to PDF in the browser. The `DocxRenderer` class opens a document, lays out its pages, and exports them as a PDF `Blob`. This guide uses the Syncfusion<sup>&reg;</sup> JS 2 global script, so no build step or bundler is needed.

## Prerequisites

- A modern web browser such as the latest versions of Microsoft Edge, Google Chrome, Mozilla Firefox, or Safari.
- A static file server. Serve the page over `http://` or `https://`, because the font downloads are restricted under the `file://` protocol.
- A text editor such as Visual Studio Code.

## CDN Syntax

The scripts are hosted on the Syncfusion CDN in the following format:

> Script: `https://cdn.syncfusion.com/ej2/{Version}/dist/ej2.min.js`

The all-in-one `ej2.min.js` bundle exposes the `ej.docxrenderer` namespace (`DocxRenderer`) and the `ej.fileutils` namespace (`FontManager`, `Save`).

N> Replace `{Version}` with the latest available version when you start a new project.

## License Registration

If your project requires a Syncfusion license, call `ej.base.registerLicense` before you create the renderer. The `ej2.min.js` bundle exposes `registerLicense` in the `ej.base` namespace. The page in the next section includes this call.

```javascript
ej.base.registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Create the HTML Page

Step 1: Create a folder named `my-app`.

Step 2: Create `index.html` in `my-app` with the following code. The script runs at the end of `<body>` so the file input exists when the handler is attached.

{% tabs %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Word to PDF</title>
    <script src="https://cdn.syncfusion.com/ej2/36.1.1/dist/ej2.min.js"></script>
</head>
<body>
    <input type="file" id="file-upload" accept=".docx,.docm,.dotx,.dotm,.html" />
    <button id="convertButton">Convert to PDF</button>

    <script>
        // Register the Syncfusion license key (required for commercial usage)
        ej.base.registerLicense('YOUR_LICENSE_KEY');

        var docxRenderer = new ej.docxrenderer.DocxRenderer();
        var FontManager = ej.fileutils.FontManager;
        var Save = ej.fileutils.Save;

        var FONTS_BASE_URL = 'https://document.syncfusion.com/content/document-editor-resources/Fonts/';
        // Core fonts. Add more font files from the same URL when your documents use other fonts.
        var FONT_FILES = ['arial.ttf', 'arialbd.ttf', 'arialbi.ttf', 'ariali.ttf', 'calibri.ttf', 'calibrib.ttf',
            'calibrii.ttf', 'calibriz.ttf', 'times.ttf', 'timesbd.ttf', 'timesbi.ttf', 'timesi.ttf',
            'verdana.ttf', 'verdanab.ttf', 'verdanai.ttf', 'verdanaz.ttf', 'segoeui.ttf', 'symbol.ttf'];

        // Downloads a font file and returns it as a Base64 string, or null when the download fails.
        function fontToBase64(fontPath) {
            return fetch(fontPath).then(function (response) {
                if (!response.ok) {
                    console.warn('Font fetch failed:', fontPath, response.status);
                    return null;
                }
                return response.blob().then(function (blob) {
                    return new Promise(function (resolve, reject) {
                        var reader = new FileReader();
                        reader.onloadend = function () {
                            var result = reader.result;
                            resolve(result && result.indexOf(',') >= 0 ? result.split(',')[1] : null);
                        };
                        reader.onerror = reject;
                        reader.readAsDataURL(blob);
                    });
                });
            }).catch(function (e) {
                console.warn('Font load error:', fontPath, e);
                return null;
            });
        }

        // Downloads the fonts and registers them with the renderer.
        function loadFonts() {
            return Promise.all(FONT_FILES.map(function (name) {
                return fontToBase64(FONTS_BASE_URL + name);
            })).then(function (fonts) {
                FontManager.registerFonts(fonts.filter(function (font) { return font; }));
            });
        }
        loadFonts();

        document.getElementById('convertButton').addEventListener('click', function () {
            var files = document.getElementById('file-upload').files;
            if (files && files.length > 0) {
                // Open the selected file. The renderer detects DOCX or html from the content.
                docxRenderer.open(files[0]).then(function () {
                    // Export the rendered pages as a PDF and download it.
                    return docxRenderer.exportAsPdfBlob();
                }).then(function (blob) {
                    Save.save('Output.pdf', blob);
                }).catch(function (error) {
                    console.error('Failed to convert the file:', error);
                });
            }
        });
    </script>
</body>
</html>
{% endhighlight %}
{% endtabs %}

## Code Explanation

- `ej.base.registerLicense(key)` registers the license key at page start.
- `new ej.docxrenderer.DocxRenderer()` creates the renderer.
- `FontManager.registerFonts(fonts)` registers the fonts that the renderer uses to measure text and embed glyphs in the PDF. Unregistered fonts are replaced, which can change the page layout.
- The click handler of `convertButton` reads the file selected in `file-upload` and starts the conversion.
- `docxRenderer.open(file)` reads the selected file and lays out the pages. The promise resolves after layout finishes.
- `docxRenderer.exportAsPdfBlob()` renders the pages into a PDF and returns a `Blob`.
- `Save.save('Output.pdf', blob)` downloads the PDF to the browser's default downloads folder.

N> The TypeScript guide lists the complete set of font files. See [Convert Word to PDF in a TypeScript app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-typescript).

## Run the Sample

Step 3: Open a terminal in `my-app` and start a static file server:

```bash
npx serve
```

Step 4: Open `http://localhost:3000`, choose a Word document, and click **Convert to PDF**. The browser downloads `Output.pdf`.

## Troubleshooting

| Problem | Cause | Resolution |
|---|---|---|
| `ej.docxrenderer is undefined` | The CDN script is missing or blocked | Confirm the `ej2.min.js` URL is reachable |
| The PDF text uses different fonts | The fonts were not loaded | Check the console for `Font fetch failed` messages |
| License warning in the page | The license key is missing or invalid | Confirm the key passed to `registerLicense` is correct for your Syncfusion account |
| Font downloads fail | The page is opened from disk | Serve the folder over `http://` |
| Nothing happens after clicking the button | No file is selected, or an element ID does not match | Select a file, and confirm the IDs are `file-upload` and `convertButton` |

## See Also

- [JavaScript Word Library documentation](https://help.syncfusion.com/document-processing/word/word-library/javascript/overview)
- [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview)
