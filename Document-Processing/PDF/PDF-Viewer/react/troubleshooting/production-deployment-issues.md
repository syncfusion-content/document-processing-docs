---
layout: post
title: Production Deployment Issues in React PDF Viewer | Syncfusion
description: Diagnose React PDF Viewer deployment issues involving resource paths, server responses, and Content Security Policy.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Production Deployment Issues in React PDF Viewer

If a PDF opens during development but not after deployment, compare the browser requests and console messages in both environments. The deployed application may use a different base path, server configuration, or Content Security Policy (CSP).

## Check document and resource requests

1. Open the deployed application, open the browser developer tools, and reload the page. In **Network**, check the document request and, for standalone mode, the `pdfium.js` and `pdfium.wasm` requests. Confirm that each request returns the expected file, not an error response or the application's HTML fallback.
2. Check the requested URLs against the deployed locations. When an application is hosted under a sub-path, include that base path in document and resource URLs. An origin-rooted URL such as `/assets/ej2-pdfviewer-lib` does not include the application's sub-path automatically.
3. Confirm that the deployment includes the PDF document and the complete `ej2-pdfviewer-lib` folder, and that the server permits access to the required files. Configure the server to serve WebAssembly files with the `application/wasm` content type. Check server logs if a request fails.
4. For cross-origin requests, check the browser console and the server's CORS response headers. Permit only the origins and request headers required by the application.
5. In server-backed mode, check the `serviceUrl` request and the web service response instead of looking for standalone PDFium assets. See [Getting started with the server-backed PDF Viewer](../getting-started-with-server-backed).

For standalone asset paths and version mismatches, see [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues).

## Check Content Security Policy

A CSP can block scripts, WebAssembly, workers, styles, fonts, images, or requests needed by the viewer. Check the browser console for the blocked URL and directive. Inspect both the `Content-Security-Policy` response headers and any CSP meta tags: a meta tag does not override a more restrictive response header.

The following is an **example**, not a universal policy. It assumes the application, PDF, and PDFium files are served from the same origin and allows Google Fonts. Add only sources required by your application and review the policy with your security team. For example, a CDN, cross-origin document, or server-backed service may require additional permitted origins.

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self';
  script-src 'self' 'wasm-unsafe-eval' blob:;
  worker-src 'self' blob:;
  connect-src 'self' data:;
  style-src 'self' blob: 'unsafe-inline' https://fonts.googleapis.com/;
  font-src 'self' https://fonts.googleapis.com/ https://fonts.gstatic.com/ data:;
  img-src 'self' data: blob:;" />
```

The example permits WebAssembly compilation, blob workers, and inline styles. These permissions have security implications; do not add them or external origins without assessing the application's needs. This example also allows external Google Fonts, so it is not a fully self-hosted policy. If the selected theme uses external fonts, either permit their origins or configure the application to serve them locally. A theme imported from npm does not by itself guarantee that all fonts are local.

Hosting the PDF, PDFium resources, and theme locally can reduce the external origins needed in CSP. See [Load the PDF Viewer with local resources](../how-to/load-pdf-viewer-with-local-resources) and [Resolve missing icons or a broken layout](./missing-icons-or-broken-layout).

### Telemetry during development

Syncfusion telemetry is enabled by default during development and automatically disabled in production builds. To disable it during development, call `Telemetry.disable()` before initializing Syncfusion components:

```js
import { Telemetry } from '@syncfusion/ej2-base';

Telemetry.disable();
```

See the [React telemetry documentation](https://ej2.syncfusion.com/react/documentation/telemetry) for details. Check the actual network requests and CSP violations for your environment rather than assuming telemetry is the cause of a production failure.
