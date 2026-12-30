---
layout: post
title: How to Load the PDF Viewer with Local Resources | Syncfusion
description: Configure the Angular PDF Viewer to load PDF documents and library files from local resources instead of a CDN for offline or restricted networks.
control: PDF Viewer
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# How to Load the PDF Viewer with Local Resources in Angular PDF Viewer

This guide shows how to configure the **Angular PDF Viewer (Standalone)** to load PDF documents and required PDFium resources from your local application instead of using a CDN.

> **Note:** Local resource loading is supported only in **standalone mode**. Do not use this approach with the server-backed PDF Viewer.

## Prerequisites

Follow the [getting started guide](../getting-started) to create a basic Angular PDF Viewer application.

## Configuration Steps

### Step 1: Copy the Resource Files

The following commands copy the `ej2-pdfviewer-lib` folder to `public/assets/`. Check your Angular project's asset configuration in `angular.json` to confirm that it serves files from `public`. If your project serves `src/assets/` instead, use that folder and update the paths accordingly.

{% tabs %}
{% highlight bash tabtitle="Windows" %}

if not exist public\assets mkdir public\assets
xcopy /E /I node_modules\@syncfusion\ej2-pdfviewer\dist\ej2-pdfviewer-lib public\assets\ej2-pdfviewer-lib

{% endhighlight %}
{% highlight bash tabtitle="Mac/Linux" %}

mkdir -p public/assets
cp -R ./node_modules/@syncfusion/ej2-pdfviewer/dist/ej2-pdfviewer-lib public/assets/ej2-pdfviewer-lib

{% endhighlight %}
{% endtabs %}

### Step 2: Add Your PDF Document

Place your PDF file inside the `public/assets/` folder.

**Your folder structure:**

```
public/
 └── assets/
     ├── ej2-pdfviewer-lib/
     │   ├── pdfium.js
     │   └── pdfium.wasm
     └── pdfsuccinctly.pdf
```

### Step 3: Update the PDF Viewer Component

Configure the Angular PDF Viewer to use local paths.

```ts
import { Component } from '@angular/core';
import { PdfViewerModule, LinkAnnotationService, BookmarkViewService,
         MagnificationService, ThumbnailViewService, ToolbarService,
         NavigationService, TextSearchService, TextSelectionService,
         PrintService, FormDesignerService, FormFieldsService,
         AnnotationService, PageOrganizerService } from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  providers: [ LinkAnnotationService, BookmarkViewService, MagnificationService,
               ThumbnailViewService, ToolbarService, NavigationService,
               TextSearchService, TextSelectionService, PrintService,
               AnnotationService, FormDesignerService, FormFieldsService, PageOrganizerService],
  template: `
    <ejs-pdfviewer
      id="pdfViewer"
      [documentPath]="documentPath"
      [resourceUrl]="resourceUrl"
      style="height: 640px; display: block">
    </ejs-pdfviewer>
  `
})
export class AppComponent {

  public documentPath: string = window.location.origin + '/assets/pdfsuccinctly.pdf';

  public resourceUrl: string = window.location.origin + '/assets/ej2-pdfviewer-lib';
}
```

These example URLs use the origin root. If the application is hosted under a sub-path, include that base path in both URLs so they match the deployed asset locations.

### Step 4: Run the Application

Run the Angular application:

```bash
ng serve --open
```

The PDF Viewer will now load the document and resources from **local assets**.

[View sample on GitHub](https://github.com/SyncfusionExamples/angular-pdf-viewer-examples/tree/master/How%20to/Refer%20resource%20url%20locally)
