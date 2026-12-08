---
layout: post
title: Getting Started with JavaScript PowerPoint in Angular app | Syncfusion
description: Learn how to create PowerPoint presentations in an Angular app using the Syncfusion JavaScript PowerPoint Library without Microsoft Office.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: angular create pptx, angular generate powerpoint, angular powerpoint library, ej2 powerpoint angular, javascript
canonical_url: https://help.syncfusion.com/document-processing/presentation/pptx-library/javascript/create-powerpoint-document-angular
---

# Getting Started with JavaScript PowerPoint in Angular app

The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) is used to create, read, and edit PowerPoint presentations. The [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) also offers functionality to insert shapes, images, text, and paragraphs with rich formatting.

This guide explains how to integrate the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) into an Angular application that runs in the browser. The sample saves the generated PowerPoint presentation with `save()` and downloads it as `Output.pptx`.

## Prerequisites

Before you begin, make sure you have the following installed:

- Angular 20 or later.
- Node.js 18 or later.
- npm 9 or later, or Yarn 1.22 or later.
- Visual Studio Code or another code editor.
- A supported browser such as the latest versions of Microsoft Edge, Google Chrome, or Mozilla Firefox.

To verify your Node.js and npm versions, run the following commands:

```bash
node --version
npm --version
```

## Project Setup

This guide includes all the steps needed to create and run the sample in an Angular application. You can either create a new project or use an existing one.

### Option A: Create a New Angular Project

If you do not have an Angular project, create one by using the Angular CLI:

```bash
npm install -g @angular/cli
ng new my-pptx-app
cd my-pptx-app
```

### Option B: Use an Existing Angular Project

If you already have an Angular project, open its root folder and continue with the package installation steps:

```bash
cd my-pptx-app
```

## Installing the JavaScript PowerPoint Library package

All Syncfusion<sup>&reg;</sup> JS 2 packages are published in `npmjs.com` registry. The `npm install` command below resolves `@syncfusion/ej2-pptx` to the latest stable version that is compatible with Angular 20 or later.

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

If your project requires a Syncfusion<sup>&reg;</sup> license, register the license key before using the PowerPoint API. Add the following code at the top of your entry point, such as `main.ts`.

```ts
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

Replace `YOUR_LICENSE_KEY` with the key from your Syncfusion account. If the license is not registered, the generated presentations include a trial watermark. For more information, see the [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview).

## Browser and Environment Compatibility

| Environment | Supported version |
| --- | --- |
| Angular | 20 or later |
| Node.js | 18.x or later |
| TypeScript | Installed with Angular |
| Visual Studio Code | Latest version recommended |
| Chrome | Latest two major versions |
| Edge | Latest two major versions |
| Firefox | Latest two major versions |

> For server-side rendering or Angular Universal, create the PowerPoint document only in browser execution paths. The sample in this guide uses a click handler that runs in the browser, so no additional lifecycle handling is required.

## Create a PowerPoint Document

Add a button to the Angular template and attach a click handler that uses the [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library) to create a new PowerPoint document.

### Step 1: Create the Template

Replace the contents of `app.html` with the following code:

{% tabs %}
{% highlight html tabtitle="app.html" %}
<button id="createPptxButton">
 Create PowerPoint Document
</button>

<router-outlet />
{% endhighlight %}
{% endtabs %}

### Step 2: Add the Component Code

Replace the contents of `app.ts` with the following code that imports the Presentation classes and creates a PowerPoint presentation:

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
import { Component, signal, AfterViewInit, Inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { registerLicense } from '@syncfusion/ej2-base';
import { Presentation, SlideLayoutType, HorizontalAlignmentType } from '@syncfusion/ej2-pptx';

registerLicense('YOUR_LICENSE_KEY');

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly title = signal('my-pptx-app');
  constructor(
    @Inject(DOCUMENT) private document: Document
  ) {}

  ngAfterViewInit(): void {
    this.document.getElementById('createPptxButton')?.addEventListener('click', this.createPowerPoint.bind(this));
  }

  async createPowerPoint(): Promise<void> {
    try {
      // Creates a Presentation instance
      const pptxDoc = Presentation.create();
      // Adds a slide to the presentation
      const slide = pptxDoc.slides.add({
        layout: SlideLayoutType.Blank
      });
      // Adds a textbox for the title
      const titleShape = slide.shapes.addTextBox({
        name: 'Title',
        bounds: {
          x: 55,
          y: 25,
          width: 850,
          height: 72
        }
      });
      // Adds a paragraph to the textbox
      const paragraph = titleShape.textBody?.addParagraph();
      if (paragraph) {
        paragraph.horizontalAlignment = HorizontalAlignmentType['Center'];
        // Adds text to the paragraph
        const textPart = paragraph.addTextPart('Hello World!!!');
        textPart.font.fontName = 'Calibri';
        textPart.font.bold = true;
        textPart.font.fontSize = 36;
      }
      // Saves the presentation
      const bytes = await pptxDoc.save();
      // Creates a blob from the bytes
      const blob = new Blob([bytes as BlobPart], {
        type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation'
      });
      // Creates a download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Output.pptx';
      // Triggers the download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      console.log('PowerPoint file created and downloaded successfully!');
    } catch (error) {
      console.error('Error creating PowerPoint file:', error);
    }
  }
}
{% endhighlight %}
{% endtabs %}

## Code Explanation

- `app.html` — contains the `createPptxButton` button and the `<router-outlet />` placeholder.
- `app.ts` — the root `App` component. It attaches a click listener to `createPptxButton` in `ngAfterViewInit`.
- `Presentation.create()` — creates a new PowerPoint presentation instance.
- `slides.add({ layout: SlideLayoutType.Blank })` — adds a blank slide to the presentation.
- `shapes.addTextBox({ name, bounds })` — adds a text box to the slide at the specified position and size.
- `textBody?.addParagraph()` — adds a paragraph to the text box.
- `HorizontalAlignmentType['Center']` — centers the paragraph horizontally.
- `addTextPart(text)` — adds text to the paragraph; `font` sets the name, bold style, and size.
- `pptxDoc.save()` — returns the presentation as a `Uint8Array`, which the sample wraps in a `Blob` and downloads as `Output.pptx`.

## Run the Application

Use the following command to run the application in the browser:

```bash
ng serve --open
```

When you click **Create PowerPoint Document**, the sample saves the presentation as `Output.pptx`.

The generated PowerPoint presentation contains a single slide with the text "Hello World!!!".

![Output PowerPoint presentation](Getting_started_images/Output.png)

## Troubleshooting

| Problem | Cause | Resolution |
|---|---|---|
| `Cannot find module '@syncfusion/ej2-pptx'` | The package is not installed | Run `npm install @syncfusion/ej2-pptx --save` |
| Button click does nothing | The listener is attached before the button exists | Confirm the listener is registered in `ngAfterViewInit` and that the button id in `app.html` is `createPptxButton` |
| `Output.pptx` does not download | The browser blocks the download | Check the browser's download settings and the downloads folder |
| Trial watermark in the output | The license key is missing or invalid | Confirm `registerLicense` is called with a valid key in `app.ts` or `main.ts` |
| Template or style file not found | The project uses the older `app.component.*` file names | Rename the references to match your project files, or use `app.html` and `app.css` as shown |

## Additional Resources

- [JavaScript PowerPoint Library](https://www.syncfusion.com/document-sdk/javascript-powerpoint-library)
- [JavaScript PowerPoint Library documentation](https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview)
- [Syncfusion licensing documentation](https://help.syncfusion.com/document-processing/licensing/overview)
