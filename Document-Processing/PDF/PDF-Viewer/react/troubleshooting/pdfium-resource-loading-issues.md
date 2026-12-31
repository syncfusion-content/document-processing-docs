---
layout: post
title: PDFium Resource Loading Issues in React PDF Viewer | Syncfusion
description: Resolve blank pages and errors caused by missing or mismatched PDFium resources in the React PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve PDFium Resource Loading Issues in React PDF Viewer

In standalone mode, the PDF Viewer loads PDFium resources from the folder specified by `resourceUrl`. A blank viewer, a failed worker request, or a PDFium method-not-found error after an upgrade can indicate that these resources are missing or do not match the viewer version.

These checks apply to standalone mode. The [server-backed PDF Viewer](../getting-started-with-server-backed) does not require `pdfium.js` and `pdfium.wasm` for rendering.

## Check the resource URL

1. Check that `resourceUrl` points to the web-accessible `ej2-pdfviewer-lib` folder, not to an individual file. See the [getting started guide](../getting-started) for configuration.
2. Open the browser developer tools, select **Network**, and reload the page. Find the requests for `pdfium.js` and `pdfium.wasm`. Confirm that they succeed and return the requested files, rather than an error page or the application's HTML fallback. Also check the console for worker, CORS, or Content Security Policy (CSP) errors.
3. Check that both files are available under the configured folder URL. For example, if the folder URL ends in `/ej2-pdfviewer-lib`, the file URLs end in `/ej2-pdfviewer-lib/pdfium.js` and `/ej2-pdfviewer-lib/pdfium.wasm`.
4. If the files are missing, copy the library assets from the installed PDF Viewer package to a folder served by the application. Follow [Load the PDF Viewer with local resources](../how-to/load-pdf-viewer-with-local-resources) for the copy and configuration steps.

If the requests work during development but fail after deployment, check the deployed paths and server configuration in [Resolve production deployment issues](./production-deployment-issues).

## Check resource versions after an upgrade

The deployed `ej2-pdfviewer-lib` files must match the installed PDF Viewer version. Older PDFium files may not contain methods required by the upgraded viewer, which can cause rendering or feature failures.

1. Check the installed versions of `@syncfusion/ej2-react-pdfviewer` and `@syncfusion/ej2-pdfviewer`, for example with `npm ls @syncfusion/ej2-react-pdfviewer @syncfusion/ej2-pdfviewer`. Resolve unintended version mismatches in the application's dependencies.
2. Replace the deployed `ej2-pdfviewer-lib` folder with the assets from the matching installed `@syncfusion/ej2-pdfviewer` package. If using a CDN, update `resourceUrl` to the matching viewer version instead.
3. Rebuild and redeploy the application and assets together. If an older copy is still served, refresh the browser cache and check any service worker or CDN cache before testing again.

## Load the document in the resourcesLoaded event

If the viewer renders but the document area stays white, the PDF may have been loaded before the PDFium resources were ready. This happens when `load()` is called in the `created` event or in any other component initialization code, such as a constructor, a life cycle hook, or a page load handler. The viewer needs the PDFium resources to open a document, and they may not be ready at that point.

1. Set `resourceUrl` to a valid, web-accessible path.
2. Call `load()` in the `resourcesLoaded` event handler, not in `created` or other initialization code.

See [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded) for a complete example.

## See also

- [Why manual file copying is required](./troubleshooting)
- [Resolve document loading issues](./document-loading-issues)
