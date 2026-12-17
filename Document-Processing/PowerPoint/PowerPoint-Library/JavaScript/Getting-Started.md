---
layout: post
title: Getting Started with JavaScript PowerPoint in React app | Syncfusion
description: Learn how to get started with the Syncfusion JavaScript PowerPoint Library in React and create PowerPoint presentations without Microsoft PowerPoint.
control: PowerPoint
platform: document-processing
documentation: ug
keywords: javascript, powerpoint, react
---

# Getting Started with JavaScript PowerPoint in React app

The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) facilitates the creation of a simple PowerPoint presentation with basic elements from scratch.

This guide explains how to integrate the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) into a React application. The sample saves the generated PowerPoint presentation with `save('Output.pptx')`.

## Video tutorial

Watch the following video to learn how to create a PowerPoint presentation in a React application using the JavaScript PowerPoint Library.

<a href="https://www.youtube.com/watch?v=onSSd9KheCg" target="_blank" rel="noopener noreferrer" aria-label="Video tutorial: Create a PowerPoint presentation in a React app using the JavaScript PowerPoint Library">Create a PowerPoint Presentation in a React App Using the JavaScript PowerPoint Library</a>

## Prerequisites

Before you begin, make sure you have the following installed:

- Node.js 18 or later.
- npm 9 or later, or Yarn 1.22 or later.
- React 18 or later.
- Visual Studio Code, Code Studio, or another code editor.
- A supported browser such as the latest versions of Microsoft Edge, Google Chrome, or Mozilla Firefox.

To verify your Node.js and npm versions, run:

```bash
node --version
npm --version
```

## Create a React Project

This guide uses [Vite](https://vitejs.dev/) to scaffold the React project. Run the following command in a terminal:

```bash
npm create vite@latest my-pptx-app -- --template react
cd my-pptx-app
```

After the project is created, install its dependencies:

```bash
npm install
```

## Install the JavaScript PowerPoint Library

All Syncfusion<sup>&reg;</sup> JS 2 packages are published in the `npmjs.com` registry. The `npm install` command below resolves `@syncfusion/ej2-pptx` to the latest stable version compatible with React 18 or later.

* To install the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library), use the following command.

```bash
npm install @syncfusion/ej2-pptx --save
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

If your project requires a Syncfusion<sup>&reg;</sup> license, register the license key before using the PowerPoint API. Add the following code at the top of your entry point, such as `App.jsx`.

```js
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. If the license is not registered, the generated presentations include a trial watermark. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Create a PowerPoint Presentation Document

Replace the contents of `App.jsx` with the following code. The file imports the Presentation classes as named exports from `@syncfusion/ej2-pptx` and creates a PowerPoint presentation. 

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% raw %}

import React from 'react';
import { registerLicense } from '@syncfusion/ej2-base';
import { Presentation, SlideLayoutType, HorizontalAlignmentType } from '@syncfusion/ej2-pptx';

registerLicense('YOUR_LICENSE_KEY');

export default function App() {
  const createPPTX = async () => {
    // Creates a Presentation instance.
    const pptxDoc = Presentation.create();
    // Adds a slide to the PowerPoint presentation.
    const slide = pptxDoc.slides.add({
      layout: SlideLayoutType.Blank
    });
    // Adds a textbox for the title.
    const titleShape = slide.shapes.addTextBox({
      bounds: {
        x: 55,
        y: 25,
        width: 850,
        height: 72
      }
    });
    const paragraph = titleShape.textBody.addParagraph();
    paragraph.horizontalAlignment = HorizontalAlignmentType.Center;
    const textPart1 = paragraph.addTextPart('Hello World!!!');
    textPart1.font.fontName = 'Calibri';
    textPart1.font.bold = true;
    textPart1.font.fontSize = 36;
    // Saves the Presentation to the file system.
    await pptxDoc.save('Output.pptx');
  };
  return (
    <div style={{ padding: '1.5rem' }}>
      <button onClick={createPPTX}>Create PowerPoint document</button>
    </div>
  );
}

{% endraw %}
{% endhighlight %}
{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PowerPoint-Examples/tree/master/Getting-started/react).

N> This sample uses **named imports** from the npm package (`import { Presentation, ... } from '@syncfusion/ej2-pptx'`). The npm package does not expose a global `ej` namespace; using `ej.pptx.Presentation` without an import will throw `ReferenceError: ej is not defined` in a Vite or Create-React-App build. If you prefer the UMD-style global, load `ej2.min.js` from the Syncfusion CDN in `index.html` instead of importing the npm package.

## Code Explanation

- `Presentation.create()` — creates a new PowerPoint presentation instance.
- `slides.add({ layout: SlideLayoutType.Blank })` — adds a blank slide to the presentation.
- `shapes.addTextBox({ bounds })` — adds a text box at the specified position and size.
- `textBody.addParagraph()` — adds a paragraph to the text box.
- `HorizontalAlignmentType.Center` — centers the paragraph horizontally.
- `addTextPart(text)` — adds text to the paragraph; `font` sets the name, bold style, and size.
- `save('Output.pptx')` — saves the presentation and triggers a browser download with the specified file name.

## Run the Application

Open a terminal in the project root and start the Vite development server:

```bash
npm run dev
```

Vite serves the application at `http://localhost:5173`. Open this URL in a browser and click **Create PowerPoint document**. The sample saves the presentation as `Output.pptx`.

The generated PowerPoint presentation contains a single slide with the text "Hello World!!!".

![Output PowerPoint presentation](Getting_started_images/Output.png)

N> If you used Create-React-App instead of Vite, the run command is `npm start` and the default URL is `http://localhost:3000`.

## Troubleshooting

| Problem | Cause | Resolution |
|---|---|---|
| `ReferenceError: ej is not defined` | The code uses the global `ej.pptx` namespace but the npm package does not expose it | Switch to named imports: `import { Presentation, ... } from '@syncfusion/ej2-pptx'` |
| `Error: Cannot find module '@syncfusion/ej2-pptx'` | The package is not installed | Run `npm install @syncfusion/ej2-pptx --save` |
| Button click does nothing | The click handler is not wired | Confirm the button uses `onClick={createPPTX}` and that `createPPTX` is defined in the same component |
| `Output.pptx` does not download | The browser blocks the download | Check the browser's download settings and the downloads folder |
| Trial watermark in the output | The license key is missing or invalid | Confirm the key is set in `App.jsx` and is the correct key for your Syncfusion account |
| Vite dev server fails to start | Port `5173` is in use | Stop the conflicting process or change the port in `vite.config.js` |

## See Also

- [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library)
- [JavaScript PowerPoint Library documentation](https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview)
- [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview)
