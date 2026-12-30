---
layout: post
title: Production Deployment Issues in ASP.NET Core PDF Viewer | Syncfusion
description: Diagnose ASP.NET Core PDF Viewer production issues by checking resource paths, server responses, and Content Security Policy.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Production Deployment Issues in ASP.NET Core PDF Viewer

If a PDF opens during development but not after deployment, compare requests and console messages in both environments. The deployed application may use a different base path, server configuration, or Content Security Policy (CSP).

## Check document and resource requests

1. In browser developer tools, reload the deployed page and inspect **Network**. For standalone mode, check the document, `pdfium.js`, and `pdfium.wasm` requests. Confirm that each returns the expected file, not an error response or an HTML fallback.
2. Check that the published application contains the files and serves them at the requested URLs. Include the application's base path when it is hosted under a sub-path: an origin-rooted path does not include it automatically. Follow [Use local resources](../how-to/local-resources) for ASP.NET Core paths. Confirm that the server serves `.wasm` files with the `application/wasm` content type, and check server logs for failures.
3. For cross-origin requests, inspect the console and CORS response headers. Allow only the origins and request headers the application requires.
4. For server-backed mode, check `serviceUrl`, its routes, the service response, and server logs instead of browser PDFium assets. Check the deployed `Syncfusion.EJ2.PdfViewer.AspNet.Core` package and platform-specific native dependencies where applicable. See [server-backed setup](../getting-started-with-server-backed).

For asset version checks, see [PDFium resource loading issues](./pdfium-resource-loading-issues).

## Check Content Security Policy

A CSP can block scripts, WebAssembly, workers, styles, fonts, images, or network requests. Check the console for the blocked URL and directive. Inspect response headers and CSP meta tags; a meta tag cannot override a more restrictive response header.

The following is an **illustrative policy**, not a universal fix. It assumes same-origin application files, PDF, and PDFium resources. It permits WebAssembly compilation, blob workers, and inline styles only if your application needs them. A CDN, cross-origin PDF, external font, or server-backed service may need additional origins. Test the actual application and review each permission with your security team before applying it.

```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self';
  script-src 'self' 'wasm-unsafe-eval' blob:;
  worker-src 'self' blob:;
  connect-src 'self';
  style-src 'self' 'unsafe-inline';
  font-src 'self' data:;
  img-src 'self' data: blob:;" />
```

`'wasm-unsafe-eval'`, `blob:`, and `'unsafe-inline'` relax protections; do not add them unless necessary. Browser support and the application's initialization scripts may require a different policy. Use nonces or hashes for inline scripts where needed rather than broadly allowing them. Hosting the theme and resources locally can reduce external origins, but inspect font requests as well. See [missing icons or broken layout](./missing-icons-or-broken-layout).

## Check telemetry during development

Syncfusion telemetry is automatically disabled in production environments. If you want to disable it during development, see the [ASP.NET Core telemetry guide](https://ej2.syncfusion.com/aspnetcore/documentation/telemetry) for the server-side API and the [JavaScript telemetry guide](https://ej2.syncfusion.com/javascript/documentation/telemetry) for EJ2 scripts. Check your installed versions and call the applicable API before initializing Syncfusion controls. Inspect actual network requests and CSP violations rather than assuming telemetry causes a production failure.
