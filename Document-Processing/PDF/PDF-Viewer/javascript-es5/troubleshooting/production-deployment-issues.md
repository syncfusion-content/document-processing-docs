---
layout: post
title: Production Deployment Issues in JavaScript (ES5) PDF Viewer | Syncfusion
description: Diagnose deployment issues involving resource paths, server responses, and Content Security Policy in the JavaScript (ES5) PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Production Deployment Issues in JavaScript (ES5) PDF Viewer

If a PDF opens during development but not after deployment, compare browser requests and console messages in both environments. The deployed application may use different paths, server settings, or a Content Security Policy (CSP).

## Check document and resource requests

1. Open browser developer tools and reload the deployed page. In **Network**, check the document request and, in standalone mode, the `pdfium.js` and `pdfium.wasm` requests. Confirm that each returns the expected file, not an error or the application's HTML fallback.
2. Compare requested URLs with deployed locations. Include the application base path when hosting under a sub-path. An origin-rooted path such as `/assets/ej2-pdfviewer-lib` does not include that base path automatically.
3. In standalone mode, deploy the document and complete `ej2-pdfviewer-lib` folder and permit access to them. Serve WebAssembly files with the `application/wasm` content type. Check server logs for failed requests.
4. For cross-origin requests, check the browser console and the server's CORS headers. Allow only the origins and request headers the application needs.
5. In server-backed mode, check the `serviceUrl` request and web service response instead of standalone PDFium assets. See [Getting started with the server-backed viewer](../getting-started-with-server-backed).

For asset paths and version mismatches, see [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues).

## Check Content Security Policy

CSP can block scripts, WebAssembly, workers, styles, fonts, images, or requests. Check the browser console for the blocked URL and directive. Inspect both response headers and CSP meta tags: a meta tag cannot override a more restrictive response header.

The following is a **conditional example**, not a universal policy. It assumes the application, PDF, scripts, theme, and PDFium files are served from the same origin. Add only sources the application needs, and review changes with your security team. A CDN, external font, cross-origin document, or server-backed service may need additional origins.

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self';
  script-src 'self' 'wasm-unsafe-eval' blob:;
  worker-src 'self' blob:;
  connect-src 'self' data:;
  style-src 'self' blob: 'unsafe-inline';
  font-src 'self' data:;
  img-src 'self' data: blob:;" />
```

The example permits WebAssembly compilation, blob workers, and inline styles. These permissions have security implications; do not add them without assessing your application's needs. A locally hosted theme can still request external fonts. Check the actual requests and host fonts locally or permit only the required origins.

See the existing [Content Security Policy guide](./content-security-policy) for ES5-specific style, font, image, and older-version guidance. Its broader examples are not required in every application; check violations and avoid `unsafe-eval` unless your version and configuration require it.

## Check telemetry during development

Syncfusion telemetry is enabled by default during development and automatically disabled in production environments. To disable it during development, follow the [JavaScript (ES5) telemetry documentation](https://ej2.syncfusion.com/javascript/documentation/telemetry). Check actual requests and CSP violations rather than assuming telemetry caused a production failure.
