---
layout: post
title: JavaScript ES5 PDF Viewer PDFium Errors | Syncfusion
description: Resolve blank pages and errors caused by missing or mismatched PDFium resources in the JavaScript (ES5) PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve PDFium Resource Loading Issues in JavaScript (ES5) PDF Viewer

In standalone mode, the viewer loads PDFium resources from the folder set by `resourceUrl`. A blank viewer, failed worker request, or missing PDFium method after an upgrade can indicate missing or mismatched files.

These checks apply to standalone mode. The [server-backed viewer](../getting-started-with-server-backed) does not use `pdfium.js` and `pdfium.wasm` for rendering.

## Check the resource URL

1. Check that `resourceUrl` points to the web-accessible `ej2-pdfviewer-lib` folder, not an individual file. See [Getting started](../getting-started).
2. Open browser developer tools, select **Network**, and reload the page. Check the `pdfium.js` and `pdfium.wasm` requests. They must return the requested files, not an error page or the application's HTML fallback. Check the console for worker, CORS, or Content Security Policy (CSP) errors.
3. Confirm that both files are available under the configured folder URL. Follow [Use local script and style references](../how-to/use-local-script-and-style-references) to host the resources locally.
4. If requests fail only after deployment, check the paths and server settings in [Resolve production deployment issues](./production-deployment-issues).

## Check versions after an upgrade

The PDFium files must match the viewer version. Older files may lack methods required by the updated viewer.

1. Check the version in the `ej2.min.js` script URL or the installed script. If you use the CDN, set `resourceUrl` to the same version as the script. If you host resources locally, replace the `ej2-pdfviewer-lib` files with files from the matching release. Follow [Use local script and style references](../how-to/use-local-script-and-style-references).
2. Redeploy the application and assets together. If old files are still served, check browser, service worker, and CDN caches.

## Load the document in the resourcesLoaded event

If the viewer renders but the document area stays white, the PDF may have been loaded before the PDFium resources were ready. This happens when `load()` is called in the `created` event or in any other component initialization code, such as a constructor, a life cycle hook, or a page load handler. The viewer needs the PDFium resources to open a document, and they may not be ready at that point.

1. Set `resourceUrl` to a valid, web-accessible path.
2. Call `load()` in the `resourcesLoaded` event handler, not in `created` or other initialization code.

See [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded) for a complete example.

## See also

- [Resolve document loading issues](./document-loading-issues)
