---
layout: post
title: Getting Started with JavaScript PowerPoint Library | Syncfusion
canonical_url: https://www.syncfusion.com/document-sdk/javascript-powerpoint-library
description: Learn how to create PowerPoint presentations in a JavaScript app using the Syncfusion PowerPoint Library without Microsoft Office.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: javascript, powerpoint, cdn
---

# Getting Started with JavaScript PowerPoint in JavaScript app

Syncfusion<sup>&reg;</sup> JS 2 (global script) is an ES5-formatted distribution of the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) that runs directly in any modern web browser without a build step or bundler. The all-in-one `ej2.min.js` bundle exposes the `ej.pptx` namespace, which contains the presentation, slide, shape, and text classes.

This guide explains how to integrate the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) into a static HTML page. The generated presentation is downloaded directly from the browser; no server-side processing is required.

## Prerequisites

Before you begin, make sure you have the following:

- A modern web browser such as the latest versions of Microsoft Edge, Google Chrome, Mozilla Firefox, or Safari.
- A static file server. The page must be served over `http://` or `https://` (not opened directly from disk) because the CDN scripts and the file download use APIs that are restricted under the `file://` protocol.
- A text editor such as Visual Studio Code, Code Studio, or Notepad.

Common static-server options include:

- **Node.js** (recommended): `npx serve` (no install required)
- **VS Code**: the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension

## CDN Syntax

The JS 2 global scripts and styles are hosted on the Syncfusion CDN in the following format:

**Syntax:**
> Script: `https://cdn.syncfusion.com/ej2/{Version}/dist/{PACKAGE_NAME}.min.js`

**Example:**
> Script: [`https://cdn.syncfusion.com/ej2/31.2.15/dist/ej2.min.js`](https://cdn.syncfusion.com/ej2/31.2.15/dist/ej2.min.js)

N> The example uses the all-in-one `ej2.min.js` bundle, which exposes the `ej.pptx` namespace along with other Essential JS 2 controls. A PowerPoint-only CDN bundle is not provided separately. Replace `31.2.15` with the latest available version when starting a new project.

## Required Dependencies

The following packages are required to use the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library). The `ej2.min.js` bundle already includes them; install them individually only when you use the NPM packages.

- `@syncfusion/ej2-pptx` — the core JavaScript PowerPoint Library
- `@syncfusion/ej2-file-utils` (`*`) — file utilities used by the PowerPoint Library
- `@syncfusion/ej2-office-common` — common Office document utilities
- `@syncfusion/ej2-xlsx` — Excel support used for chart data
- `@syncfusion/ej2-base` — base utilities and license registration
- `@syncfusion/ej2-compression` — compression support used internally by the PowerPoint Library

## Create the HTML Page

Step 1: Create a folder named `my-app` for your project.

Step 2: Add the CDN reference in the `<head>` of `index.html` (the file is created in the next step).

{% tabs %}
{% highlight html tabtitle="index.html" %}
<head>
    <!-- JavaScript PowerPoint Library (CDN) -->
    <script src="https://cdn.syncfusion.com/ej2/31.2.15/dist/ej2.min.js"></script>
</head>
{% endhighlight %}
{% endtabs %}

Step 3: Create a complete `index.html` inside `my-app` with the following content. The CDN reference is loaded in the `<head>` and the presentation script is placed at the end of `<body>` so the button exists before the click handler is attached.

{% tabs %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Create PowerPoint document</title>
    <!-- JavaScript PowerPoint Library (CDN) -->
    <script src="https://cdn.syncfusion.com/ej2/31.2.15/dist/ej2.min.js"></script>
</head>
<body>
    <h1>Create PowerPoint document</h1>
    <p>Click the button to generate and download a PowerPoint presentation.</p>
    <button id="createPptx">Generate PowerPoint document</button>
    <script>
        // Register the Syncfusion license key
        ej.base.registerLicense('YOUR_LICENSE_KEY');

        document.getElementById('createPptx').addEventListener('click', async function () {
            // Creates a Presentation instance
            const pptxDoc = ej.pptx.Presentation.create();
            // Adds a slide to the presentation
            const slide = pptxDoc.slides.add({
                layout: ej.pptx.SlideLayoutType.Blank
            });
            // Adds a textbox for the title
            const titleShape = slide.shapes.addTextBox({
                bounds: {
                    x: 55,
                    y: 25,
                    width: 850,
                    height: 72
                }
            });
            // Adds a paragraph to the textbox
            const paragraph = titleShape.textBody.addParagraph();
            paragraph.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Center;
            // Adds text to the paragraph
            const textPart = paragraph.addTextPart('Hello World!!!');
            textPart.font.fontName = 'Calibri';
            textPart.font.bold = true;
            textPart.font.fontSize = 36;
            // Saves and downloads the presentation (client-side)
            await pptxDoc.save('Output.pptx');
        });
    </script>
</body>
</html>
{% endhighlight %}
{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Getting-started/javascript).

N> The script tag is placed at the end of `<body>` so that `document.getElementById('createPptx')` finds the button. If you prefer to put the script in `<head>`, wrap the listener registration in a `DOMContentLoaded` event.

## License Registration

If your project requires a Syncfusion<sup>&reg;</sup> license, register the license key before using the PowerPoint API. Add the following code at the top of your script. When you use the NPM packages instead of the CDN bundle, import `registerLicense` from `@syncfusion/ej2-base`.

```js
ej.base.registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. If the license is not registered, the generated presentations include a trial watermark. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Code Explanation

- `ej.pptx.Presentation.create()` — creates a new PowerPoint presentation instance.
- `slides.add({ layout })` — adds a slide; `ej.pptx.SlideLayoutType.Blank` creates a blank slide.
- `shapes.addTextBox({ bounds })` — adds a text box to the slide at the specified position and size, in points.
- `textBody.addParagraph()` — adds a paragraph to the text box.
- `ej.pptx.HorizontalAlignmentType.Center` — centers the paragraph horizontally.
- `addTextPart(text)` — adds text content to the paragraph.
- `font.fontName`, `font.bold`, and `font.fontSize` — set the font name, bold style, and size of the text.
- `save('Output.pptx')` — saves the presentation and **triggers a client-side browser download** with the specified file name. Nothing is written to the server.

## Run the Sample

Step 4: Open a terminal in the `my-app` folder and start a static file server.

Using `npx serve` (no install required):

```bash
npx serve
```

Step 5: Open the served URL in your browser. For `npx serve`, the default URL is `http://localhost:3000`.

Click **Generate PowerPoint document**. The browser downloads `Output.pptx`, which contains a single slide with the text "Hello World!!!".

![Output PowerPoint presentation](Getting_started_images/Output.png)

## Troubleshooting

| Problem | Cause | Resolution |
|---|---|---|
| `ej is not defined` in the browser console | The CDN script tag is missing or blocked | Confirm the `<script src="https://cdn.syncfusion.com/ej2/.../ej2.min.js"></script>` reference is reachable and not blocked by an ad blocker or network policy |
| `ej.pptx` is undefined | The CDN version does not include the PowerPoint library | Use a CDN version that includes the `ej.pptx` namespace |
| Button click does nothing | The script runs before the button is in the DOM | Move the `<script>` tag to the end of `<body>`, or wrap the listener in a `DOMContentLoaded` event |
| `Output.pptx` does not download | The browser blocks the download | Check the browser's download settings and the downloads folder |
| CORS or `file://` errors | The page is opened directly from disk | Serve the folder over `http://` using `npx serve` or a similar static server |
| Trial watermark in the output | The license key is missing or invalid | Confirm `ej.base.registerLicense` is called with a valid key before creating the presentation |

## See Also

- [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library)
- [JavaScript PowerPoint Library documentation](https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview)
- [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview)

For build-tool-based workflows (React, Vue, Angular, TypeScript, Node.js), see the corresponding guides in the [JavaScript PowerPoint Library documentation](https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview).
