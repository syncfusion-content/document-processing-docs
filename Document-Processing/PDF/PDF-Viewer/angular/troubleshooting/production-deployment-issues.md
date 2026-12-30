---
layout: post
title: Production Deployment Issues in Angular PDF Viewer | Syncfusion
description: Diagnose Angular PDF Viewer deployment issues involving paths, server responses, and Content Security Policy.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Production Deployment Issues in Angular PDF Viewer

If a PDF opens during development but not after deployment, compare browser requests and console messages in both environments. The deployed application may use a different base path, server configuration, or Content Security Policy (CSP).

## Check document and resource requests

1. Open the deployed application and reload it with browser developer tools open. In **Network**, check the document request and, in standalone mode, requests for `pdfium.js` and `pdfium.wasm`. Confirm that each response contains the expected file rather than an error page or the application's HTML fallback.
2. Compare the requested URLs with the deployed locations. When the application is hosted under a sub-path, include that base path in document and resource URLs. An origin-rooted URL such as `/assets/ej2-pdfviewer-lib` does not include the application's sub-path automatically.
3. In standalone mode, confirm that the deployment includes the PDF and the complete `ej2-pdfviewer-lib` folder and that the server permits access. Serve WebAssembly files with the `application/wasm` content type. Check server logs if a request fails.
4. For cross-origin requests, check the console and the server's CORS response headers. Permit only the origins and request headers the application needs.
5. In server-backed mode, check the `serviceUrl` request and the web service response instead of looking for standalone PDFium assets. See [Getting started with the server-backed PDF Viewer](../getting-started-with-server-backed).

For standalone paths and version mismatches, see [PDFium resource loading issues](./pdfium-resource-loading-issues).

## Check Content Security Policy

A CSP can block scripts, WebAssembly, workers, styles, fonts, images, or requests needed by the viewer. Check the console for the blocked URL and directive. Inspect both the `Content-Security-Policy` response headers and any CSP meta tags. A meta tag cannot override a more restrictive response header.

The following is a conditional example, not a universal policy. It assumes the application, PDF, and PDFium files are served from the same origin and permits Google Fonts. A CDN, cross-origin document, or server-backed service may need additional permitted origins. Review the actual requests and policy with your security team.

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self';
  script-src 'self' 'wasm-unsafe-eval' blob:;
  worker-src 'self' blob:;
  connect-src 'self' data:;
  style-src 'self' blob: 'unsafe-inline' https://fonts.googleapis.com/;
  font-src 'self' https://fonts.googleapis.com/ https://fonts.gstatic.com/ data:;
  img-src 'self' data: blob:;" />
```

This example permits WebAssembly compilation, blob workers, and inline styles. These permissions have security implications; add them only if needed and after assessing the risk. External Google Fonts make this policy not fully self-hosted. Host required fonts locally or permit only the font origins your theme uses. An npm theme may still reference external fonts.

Hosting the PDF, PDFium resources, and theme locally can reduce the external origins needed in CSP. See [local resources](../how-to/load-pdf-viewer-with-local-resources) and [missing icons or a broken layout](./missing-icons-or-broken-layout).

### Telemetry during development

Syncfusion telemetry is enabled by default during development and automatically disabled in production environments. To disable it during development, call `Telemetry.disable()` before initializing Syncfusion components:

```ts
import { Telemetry } from '@syncfusion/ej2-base';

Telemetry.disable();
```

See the [Angular telemetry documentation](https://ej2.syncfusion.com/angular/documentation/telemetry). Check actual network requests and CSP violations rather than assuming telemetry causes a production failure.
