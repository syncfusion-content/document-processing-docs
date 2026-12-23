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

* [Node.js](https://nodejs.org/en) (to install Bun globally with `npm` if Bun is not already installed).
* [Bun](https://bun.com/) installed on your machine. If you do not have Bun yet, install it globally:

```bash
npm install -g bun
```

* See the [System requirements](../../../../System-Requirements) for detailed platform requirements.

## Create a Vite React application with Bun

Create a new Vite project using Bun and choose the React + TypeScript template:

```bash
bun create vite bun-react-app
```

When prompted, select the following options:

```text
Select a framework:
> React

Select a variant:
> TypeScript
```

Navigate to the project directory and install dependencies with Bun:

```bash
cd bun-react-app
bun install
```

## Configure the dev script for Bun

Update the `"dev"` script in `package.json` so Vite runs on the Bun runtime using `bunx --bun vite`:

```json
  "scripts": {
    "dev": "bunx --bun vite",
    "build": "tsc -b && vite build",
    "lint": "oxlint",
    "preview": "vite preview"
  }
```

## Install Syncfusion<sup style="font-size:70%">&reg;</sup> React packages

Install the `@syncfusion/ej2-react-pdfviewer` package in your project:

```bash
npm install @syncfusion/ej2-react-pdfviewer --save
```

## Import the required CSS styles

Install the [Tailwind 3](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme) theme package:

```bash
npm install @syncfusion/ej2-tailwind3-theme
```

Add the PDF Viewer stylesheet import to `src/index.css`:

```css
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pdfviewer/index.css';
```

N> The `index.css` file includes all required dependent component styles for the PDF Viewer. You do not need to import individual dependency styles separately.

## Add the React PDF Viewer component

Replace the contents of `src/App.tsx` with the following code to render the `PdfViewerComponent` with its required services:

{% tabs %}
{% highlight js tabtitle="Standalone" %}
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

## Run the application

Start the development server with Bun:

```bash
bun run dev
```

## Build for production

Create a production build using Vite on Bun:

```bash
bunx --bun vite build
```

N> [View the Vite and Bun PDF Viewer sample in the GitHub repository](https://github.com/SyncfusionExamples/react-pdf-viewer-examples/tree/master/Environment%20Integration/Vite%20and%20Bun/bun-react-app)

**See also**

* [Getting Started with Next.js and React PDF Viewer](./nextjs-getting-started)
* [Getting Started with React PDF Viewer in Preact](./preact)
* [Deploy and Integrate React PDF Viewer in SharePoint Framework](./sharepoint)
* [Tauri Integration for React PDF Viewer](./tauri)
