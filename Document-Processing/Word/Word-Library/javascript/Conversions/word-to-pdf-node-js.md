---
layout: post
title: Convert Word to PDF in a Node.js app | Syncfusion
description: Learn how to host a Word to PDF conversion page with Node.js and the Syncfusion JavaScript Word Library, without Microsoft Word.
platform: document-processing
control: Word
documentation: ug
keywords: node word to pdf, html to pdf node, ej2 docx renderer, express
canonical_url: https://help.syncfusion.com/document-processing/word/word-library/javascript/conversions/word-to-pdf-node-js
---

# Convert Word to PDF in a Node.js app

The JavaScript Word Library converts Word documents to PDF in the browser. This guide uses a Node.js Express server to host the page and the Syncfusion<sup>&reg;</sup> browser script from `node_modules`. The conversion runs in the browser, so the Word document never leaves the user's machine.

## Prerequisites

- Node.js 18 or later.
- npm 9 or later.
- A code editor such as Visual Studio Code.
- A supported browser such as the latest versions of Microsoft Edge, Google Chrome, or Mozilla Firefox.

## Create a Node.js Project

```bash
mkdir word-to-pdf-node
cd word-to-pdf-node
npm init -y
mkdir public
```

The final project structure is:

```text
word-to-pdf-node/
├── public/
│   └── index.html
├── server.js
└── package.json
```

## Install Dependencies

```bash
npm install @syncfusion/ej2-docx-renderer express --save
```

- `@syncfusion/ej2` provides the `dist/ej2.min.js` browser bundle that exposes `ej.docxrenderer` and `ej.fileutils`.
- `express` serves the page and the bundle.

## License Registration

If your project requires a Syncfusion license, add the following line in the page script, before you create the renderer. The page in the "Create the Page" section includes this call.

```javascript
ej.base.registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Create the Server

Create `server.js` in the project root. It serves the `public` folder and exposes the Syncfusion bundle at `/vendor/ej2.min.js`.

{% tabs %}
{% highlight javascript tabtitle="server.js" %}
const path = require('path');
const express = require('express');

const app = express();
const PORT = 3000;

// Serve the Syncfusion browser bundle from node_modules
app.get('/vendor/ej2.min.js', (req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', '@syncfusion', 'ej2', 'dist', 'ej2.min.js'));
});

// Serve frontend files from the public directory
app.use(express.static('public'));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
{% endhighlight %}
{% endtabs %}

## Create the Page

Create `public/index.html` with the following code. It loads the bundle from the server and converts the selected file in the browser when you click **Convert to PDF**.

{% tabs %}
{% highlight html tabtitle="public/index.html" %}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Word to PDF</title>
    <script src="/vendor/ej2.min.js"></script>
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
        Promise.all(FONT_FILES.map(function (name) {
            return fontToBase64(FONTS_BASE_URL + name);
        })).then(function (fonts) {
            FontManager.registerFonts(fonts.filter(function (font) { return font; }));
        });

        document.getElementById('convertButton').addEventListener('click', function () {
            var files = document.getElementById('file-upload').files;
            if (files && files.length > 0) {
                // Open the file. The renderer detects DOCX or HTML from the content.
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

N> The TypeScript guide lists the complete set of font files. See [Convert Word to PDF in a TypeScript app](/document-processing/word/word-library/javascript/conversions/word-to-pdf-typescript).

## Run the Application

```bash
node server.js
```

Open `http://localhost:3000`, choose a Word document, and click **Convert to PDF**. The browser downloads `Output.pdf`.

## Troubleshooting

| Problem | Cause | Resolution |
|---|---|---|
| `Cannot find module 'express'` | Express is not installed | Run `npm install express` |
| `404` for `/vendor/ej2.min.js` | `@syncfusion/ej2` is not installed | Run `npm install @syncfusion/ej2 --save` |
| `EADDRINUSE` on port 3000 | Another process uses the port | Stop the process or change `PORT` in `server.js` |
| The PDF text uses different fonts | The fonts were not loaded | Check the browser console for `Font fetch failed` messages |

## See Also

- [JavaScript Word Library documentation](https://help.syncfusion.com/document-processing/word/word-library/javascript/overview)
- [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview)
