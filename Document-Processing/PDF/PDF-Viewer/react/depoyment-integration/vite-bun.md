---
layout: post
title: Getting Started with Vite and Bun in React PDF Viewer | Syncfusion
description: Create a Vite and React application with Bun that uses the Syncfusion React PDF Viewer to render and interact with PDF documents in the browser.
control: PDF Viewer
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with Vite and Bun in React PDF Viewer

This guide shows how to create a Vite React application using [Bun](https://bun.com/) and integrate the [React PDF Viewer](https://www.syncfusion.com/pdf-viewer-sdk/react-pdf-viewer) component. For more details on running Vite with Bun, see the [Bun Vite guide](https://bun.com/guides/ecosystem/vite).

## Prerequisites

Before you start, make sure you have:

* [Bun](https://bun.com/) installed on your machine. If you do not have Bun yet, use the [Bun installer](https://bun.com/docs/installation), or install it globally with `npm` (requires [Node.js](https://nodejs.org/en)):

```bash
npm install -g bun
```

* See the [System requirements](../../../../System-Requirements) for detailed platform requirements.

## Create a Vite React application with Bun

Create a new Vite project using Bun with the React + TypeScript template:

```bash
bun create vite bun-react-app --template react-ts
```

If you are prompted to install dependencies and start the app immediately, choose **No**.

Navigate to the project directory and install dependencies with Bun:

```bash
cd bun-react-app
bun install
```

## Configure the scripts for Bun

Update the `dev`, `build`, and `preview` scripts in `package.json` so Vite runs on the Bun runtime. Leave the other scripts unchanged:

```json
"scripts": {
  "dev": "bunx --bun vite",
  "build": "tsc -b && bunx --bun vite build",
  "preview": "bunx --bun vite preview"
}
```

## Install Syncfusion<sup style="font-size:70%">&reg;</sup> React packages

Install the `@syncfusion/ej2-react-pdfviewer` package in your project:

```bash
bun add @syncfusion/ej2-react-pdfviewer
```

## Import the required CSS styles

Install the [Tailwind 3](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme) theme package:

```bash
bun add @syncfusion/ej2-tailwind3-theme
```

Replace the contents of `src/index.css` with the following styles. The default Vite styles can conflict with the PDF Viewer layout, so remove them:

```css
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pdfviewer/index.css';

body {
  margin: 0;
}
```

N> The `index.css` file includes all required dependent component styles for the PDF Viewer. You do not need to import individual dependency styles separately.

## Add the React PDF Viewer component

Replace the contents of `src/App.tsx` with the following code to render the `PdfViewerComponent` with its required services:

{% tabs %}
{% highlight js tabtitle="App.tsx" %}
{% raw %}
import {
  PdfViewerComponent,
  Toolbar,
  Magnification,
  Navigation,
  LinkAnnotation,
  BookmarkView,
  ThumbnailView,
  Print,
  TextSelection,
  Annotation,
  TextSearch,
  FormFields,
  FormDesigner,
  PageOrganizer,
  LayerView,
  Inject
} from '@syncfusion/ej2-react-pdfviewer';

export default function App() {
  return (
    <PdfViewerComponent
      id="container"
      // Specifies the URL (for example, a file from the public folder) or a Base64-encoded PDF.
      documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
      // Specifies the path to the PDFium resource files required for the PDF Viewer to function.
      resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
      // Sets the height of the PDF Viewer to fill the browser window.
      style={{ height: '100vh' }}
    >
      <Inject
        services={[
          Toolbar,
          Magnification,
          Navigation,
          Annotation,
          LinkAnnotation,
          BookmarkView,
          ThumbnailView,
          Print,
          TextSelection,
          TextSearch,
          FormFields,
          FormDesigner,
          PageOrganizer,
          LayerView
        ]}
      />
    </PdfViewerComponent>
  );
}
{% endraw %}
{% endhighlight %}
{% endtabs %}

N> Keep the version in the `resourceUrl` in line with the installed `@syncfusion/ej2-react-pdfviewer` package version. To check the installed version, run `bun pm ls`.

## Run the application

Start the development server with Bun:

```bash
bun run dev
```

Open the URL shown in the terminal (`http://localhost:5173` by default). The PDF Viewer loads and displays the sample PDF document.

N> A trial license banner appears until you register a valid license key. For more information, see [License key registration](https://ej2.syncfusion.com/react/documentation/licensing/license-key-registration).

## Build for production

Create a production build using Vite on Bun:

```bash
bun run build
```

Preview the production build locally:

```bash
bun run preview
```

N> [View the Vite and Bun PDF Viewer sample in the GitHub repository](https://github.com/SyncfusionExamples/react-pdf-viewer-examples/tree/master/Environment%20Integration/Vite%20and%20Bun/bun-react-app)

**See also**

* [Getting Started with Next.js and React PDF Viewer](./nextjs-getting-started)
* [Getting Started with React PDF Viewer in Preact](./preact)
* [Deploy and Integrate React PDF Viewer in SharePoint Framework](./sharepoint)
* [Tauri Integration for React PDF Viewer](./tauri)
