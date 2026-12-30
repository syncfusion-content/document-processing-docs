---
layout: post
title: Document Loading Issues in JavaScript (ES6) PDF Viewer | Syncfusion
description: Resolve document loading issues in the JavaScript (ES6) PDF Viewer v23.1 and later by using dataBind, validating URLs, and checking CORS and CSP settings.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Troubleshoot Document Load Issues in TypeScript PDF Viewer v23.1+

If a document does not render in the viewer when using version 23.1 or newer, follow these steps:

1. Call `viewer.dataBind()` before `load()`. Starting with v23.1, an explicit `dataBind()` call is required to initialize data binding and render correctly. Ensure `dataBind()` is invoked after `appendTo()` and before `load()` as shown in the example.

```ts
import { PdfViewer, Toolbar,Magnification,Navigation, Annotation, LinkAnnotation,ThumbnailView,BookmarkView,
TextSelection, TextSearch, Print} from '@syncfusion/ej2-pdfviewer';

PdfViewer.Inject(Toolbar,Magnification,Navigation, Annotation, LinkAnnotation,ThumbnailView,BookmarkView,
TextSelection, TextSearch, Print);

let pdfviewer: PdfViewer = new PdfViewer({enableDownload: true});
pdfviewer.serviceUrl = 'https://document.syncfusion.com/web-services/pdf-viewer/api/pdfviewer/';
pdfviewer.appendTo('#PdfViewer');
pdfviewer.dataBind();
pdfviewer.load('https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf', null);
```

2. Verify the document source: ensure the document URL or file path is correct and reachable.
3. Check network connectivity: the viewer requires network access to fetch remote documents.
4. Inspect console errors using browser developer tools to identify runtime or network failures.
5. Confirm initialization order: instantiate the viewer, call `dataBind()`, then call `load()`.
6. Upgrade to the latest viewer release; the issue may be fixed in newer versions.
7. Configure CORS correctly for cross-origin documents so the viewer can retrieve remote files.
8. Review Content Security Policy (CSP) settings and permit any external resources required by the viewer.

N> For v23.1 and later, ensure `dataBind()` is called before `load()`; earlier releases may not require this call.

Following this checklist typically resolves document loading issues in v23.1 and later.

## Related troubleshooting guides

- [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues)
- [Resolve production deployment issues](./production-deployment-issues)
- [Resolve missing icons or a broken layout](./missing-icons-or-broken-layout)
- [Resolve a license warning or watermark](./license-warning-or-watermark)
