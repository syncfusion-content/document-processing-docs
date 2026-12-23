---
layout: post
title: Getting Started with JavaScript PowerPoint in Vue app | Syncfusion
description: Learn how to get started with the Syncfusion JavaScript PowerPoint in Vue application. Easy steps to create presentations without depending on Microsoft Office.
control: PowerPoint
platform: document-processing
documentation: ug
keywords: powerpoint, vue, vue 3, vue 2, javascript
canonical_url: https://help.syncfusion.com/document-processing/presentation/pptx-library/javascript/create-powerpoint-document-vue
---

# Getting Started with JavaScript PowerPoint in Vue app

The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) is used to create, read, and edit PowerPoint presentations. The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) also offers functionality to insert shapes, images, text, and paragraphs with rich formatting.

This guide explains how to integrate the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) into a Vue application that runs in the browser. The sample saves the generated PowerPoint presentation with `save('Output.pptx')`.

> Vue 2 reached end-of-life on December 31, 2023. This guide leads with **Vue 3** (recommended) and provides a separate Vue 2 path for legacy projects.

## Prerequisites

Before you begin, make sure you have the following installed:

- Node.js 18 or later.
- npm 9 or later, or Yarn 1.22 or later.
- Visual Studio Code, Code Studio, or another code editor.
- A supported browser such as the latest versions of Microsoft Edge, Google Chrome, or Mozilla Firefox.

To verify your Node.js and npm versions, run:

```bash
node --version
npm --version
```

## Create a Vue 3 Project (Recommended)

Create a new Vue 3 project using the official scaffolding tool. This guide uses [Vite](https://vitejs.dev/) as the bundler.

```bash
npm create vue@latest my-pptx-app
cd my-pptx-app
npm install
```

When prompted, choose the default options (TypeScript is optional; this guide uses plain JavaScript).

The final project structure is:

```text
my-pptx-app/
├── public/
├── src/
│   ├── App.vue
│   ├── main.js
│   └── components/
├── index.html
└── package.json
```

## Install the JavaScript PowerPoint Library

All Syncfusion<sup>&reg;</sup> JS 2 packages are published in the `npmjs.com` registry. The `npm install` command below resolves `@syncfusion/ej2-pptx` to the latest stable version compatible with Vue 2.7+ or Vue 3.4+.

* To install the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library), use the following command.

```bash
npm install @syncfusion/ej2-pptx --save
```

* If you prefer Yarn, use the following command.

```bash
yarn add @syncfusion/ej2-pptx
```

### Required Dependencies

The following packages are required to use the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library):

- `@syncfusion/ej2-pptx` — the core JavaScript PowerPoint Library
- `@syncfusion/ej2-file-utils` (`*`) — file utilities used by the PowerPoint Library
- `@syncfusion/ej2-office-common` — common Office document utilities
- `@syncfusion/ej2-xlsx` — Excel support used for chart data
- `@syncfusion/ej2-base` — base utilities and license registration
- `@syncfusion/ej2-compression` — compression support used internally by the PowerPoint Library

## License Registration

If your project requires a Syncfusion<sup>&reg;</sup> license, register the license key before using the PowerPoint API. Add the following code at the top of your entry point, such as `main.js`.

```js
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. If the license is not registered, the generated presentations include a trial watermark. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Create a PowerPoint Document

### Step 1: Create the Vue Component

Replace the contents of `src/App.vue` with the following code. The script imports the PowerPoint classes as named exports from `@syncfusion/ej2-pptx` and creates a one-slide presentation in a click handler. The same code works for both Vue 2 and Vue 3:

{% tabs %}
{% highlight html tabtitle="App.vue" %}
<script>
import { registerLicense } from '@syncfusion/ej2-base';
import {
  Presentation,
  SlideLayoutType,
  HorizontalAlignmentType
} from '@syncfusion/ej2-pptx';

registerLicense('YOUR_LICENSE_KEY');

export default {
  name: 'App',
  methods: {
    async createPptx() {
      // Creates a Presentation instance
      const pptxDoc = Presentation.create();

      // Adds a slide to the presentation
      const slide = pptxDoc.slides.add({
        layout: SlideLayoutType.Blank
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
      paragraph.horizontalAlignment = HorizontalAlignmentType.Center;

      // Adds text to the paragraph
      const textPart = paragraph.addTextPart('Hello World!!!');
      textPart.font.fontName = 'Calibri';
      textPart.font.bold = true;
      textPart.font.fontSize = 36;

      // Saves the Presentation to the file system.
      await pptxDoc.save('Output.pptx');
    }
  }
};
</script>

<template>
  <div id="app">
    <button @click="createPptx">Create PowerPoint document</button>
  </div>
</template>
{% endhighlight %}
{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Getting-started/vue).

N> This sample uses **named imports** from the npm package (`import { Presentation, ... } from '@syncfusion/ej2-pptx'`). The npm package does not expose a global `ej` namespace; using `ej.pptx.Presentation` without an import will throw `ReferenceError: ej is not defined` in a Vite or Vue CLI build. If you prefer the UMD-style global, load `ej2.min.js` from the Syncfusion CDN in `index.html` (or `public/index.html`) instead of importing the npm package.

N> A click handler is used in this example, so no additional setup is required. The PowerPoint classes load when the import runs at module evaluation time, which happens before any user interaction.

## Run the Application

### Vue 3 (Vite)

Open a terminal in the project root and start the Vite development server:

```bash
npm run dev
```

Vite serves the application at `http://localhost:5173`. Open this URL in a browser and click **Create PowerPoint document**. The sample saves the presentation as `Output.pptx`.

The generated PowerPoint presentation contains a single slide with the text "Hello World!!!".

![Output PowerPoint presentation](Getting_started_images/Output.png)


## See Also

- [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library)
- [JavaScript PowerPoint Library documentation](https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview)
