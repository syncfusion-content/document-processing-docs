---
layout: post
title: PDFium Resource Loading Issues in Angular PDF Viewer | Syncfusion
description: Resolve blank pages and PDFium errors in the Angular PDF Viewer by checking resource paths and package versions.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve PDFium Resource Loading Issues in Angular PDF Viewer

In standalone mode, the PDF Viewer loads PDFium resources from the folder specified by `resourceUrl`. A blank viewer, a failed worker request, or a PDFium method-not-found error after an upgrade can indicate that these resources are missing or do not match the viewer version.

These checks apply to standalone mode. The [server-backed PDF Viewer](../getting-started-with-server-backed) does not require browser-side `pdfium.js` and `pdfium.wasm` for rendering.

## Check the resource URL

1. Check that `resourceUrl` points to the web-accessible `ej2-pdfviewer-lib` folder, not an individual file. In an Angular template, bind the folder URL with `[resourceUrl]="resourceUrl"`.
2. Open browser developer tools, select **Network**, and reload the page. Check requests for `pdfium.js` and `pdfium.wasm`. Each response must contain the requested file, not an error page or the application's HTML fallback. Check the console for worker, CORS, and Content Security Policy (CSP) errors.
3. If the folder URL ends in `/ej2-pdfviewer-lib`, check that the file URLs end in `/ej2-pdfviewer-lib/pdfium.js` and `/ej2-pdfviewer-lib/pdfium.wasm`.
4. If the files are missing, copy the complete folder from the installed viewer package to a location served by the application. For example, copy `node_modules/@syncfusion/ej2-pdfviewer/dist/ej2-pdfviewer-lib` to `src/assets/ej2-pdfviewer-lib` if your Angular build serves `src/assets` at `/assets`. Check the `assets` configuration in `angular.json`; some projects serve files from `public` instead. See [Load the PDF Viewer with local resources](../how-to/load-pdf-viewer-with-local-resources).

If the requests work during development but fail after deployment, check [production deployment issues](./production-deployment-issues).

## Check resource versions after an upgrade

1. Check the installed versions with `npm ls @syncfusion/ej2-angular-pdfviewer @syncfusion/ej2-pdfviewer`. Resolve unintended package version mismatches.
2. Replace the deployed `ej2-pdfviewer-lib` folder with the assets from the matching installed `@syncfusion/ej2-pdfviewer` package. If you use a CDN, update `resourceUrl` to the matching viewer version.
3. Rebuild and deploy the application and assets together. If the browser still receives older files, check the browser, service worker, and CDN caches.

## Load the document in the resourcesLoaded event

If the viewer renders but the document area stays white, the PDF may have been loaded before the PDFium resources were ready. This happens when `load()` is called in the `created` event or in any other component initialization code, such as a constructor, a life cycle hook, or a page load handler. The viewer needs the PDFium resources to open a document, and they may not be ready at that point.

1. Set `resourceUrl` to a valid, web-accessible path.
2. Call `load()` in the `resourcesLoaded` event handler, not in `created` or other initialization code.

See [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded) for a complete example.

## See also

- [Why manual file copying is required](./troubleshooting)
- [Resolve document loading issues](./document-loading-issues)
