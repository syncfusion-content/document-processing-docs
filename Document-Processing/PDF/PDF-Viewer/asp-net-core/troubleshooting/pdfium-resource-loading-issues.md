---
layout: post
title: PDFium Resource Loading Issues in ASP.NET Core PDF Viewer | Syncfusion
description: Resolve blank pages and PDFium errors in the ASP.NET Core PDF Viewer by checking resource paths and package versions.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve PDFium Resource Loading Issues in ASP.NET Core PDF Viewer

In standalone mode, the viewer loads PDFium files from the folder configured by `resourceUrl` (`ResourceUrl` in the MVC helper). A blank viewer, a failed resource request, or a method-not-found error after an upgrade can indicate missing or mismatched files. These checks do not apply to [server-backed rendering](../getting-started-with-server-backed), which uses a service instead of browser PDFium files.

## Check the resource URL

1. Check that `resourceUrl` points to a web-accessible `ej2-pdfviewer-lib` folder, not an individual file. For local hosting, follow [Use local resources](../how-to/local-resources); the example uses `wwwroot/ej2-pdfviewer-lib`.
2. In browser developer tools, reload the page and check **Network** for `pdfium.js` and `pdfium.wasm`. Both requests must return the expected files, not an error page or an HTML fallback. Check the console for worker, CORS, or Content Security Policy (CSP) errors.
3. Check the deployed folder and the URL, including any application base path. If `resourceUrl` ends in `/ej2-pdfviewer-lib`, the files should be available beneath that URL. See [production deployment issues](./production-deployment-issues) for server and MIME-type checks.

## Check versions after an upgrade

1. Check the installed `Syncfusion.EJ2.AspNet.Core` version in the project's NuGet package manager or project package references. Compare it with the version of `ej2.min.js` loaded by the browser and the CDN version in the resource URL, if used.
2. Use the matching release of the complete `ej2-pdfviewer-lib` folder with the matching viewer script. If using the Syncfusion CDN, update the resource URL to the same release as the script. If hosting locally, replace the deployed resource folder with files from that release and follow the [local resource guide](../how-to/local-resources).
3. Redeploy the script and resources together. If old files are still served, check browser, CDN, and service worker caches.

See [document loading issues](./document-loading-issues) if the resources load but the PDF does not.

## Load the document in the resourcesLoaded event

If the viewer renders but the document area stays white, the PDF may have been loaded before the PDFium resources were ready. This happens when `load()` is called in the `created` event or in any other component initialization code, such as a constructor, a life cycle hook, or a page load handler. The viewer needs the PDFium resources to open a document, and they may not be ready at that point.

1. Set `resourceUrl` to a valid, web-accessible path.
2. Call `load()` in the `resourcesLoaded` event handler, not in `created` or other initialization code.

See [Load a document after resources are loaded](../how-to/load-document-after-resources-loaded) for a complete example.
