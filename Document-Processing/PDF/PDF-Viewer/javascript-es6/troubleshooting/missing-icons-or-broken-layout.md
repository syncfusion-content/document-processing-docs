---
layout: post
title: Missing Icons or Broken Layout in JavaScript (ES6) PDF Viewer | Syncfusion
description: Resolve missing icons and layout problems by checking themes and Content Security Policy in the JavaScript (ES6) PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Missing Icons or a Broken Layout in JavaScript (ES6) PDF Viewer

Missing toolbar icons, unstyled controls, or a broken layout can result from a missing theme, failed font request, CSP violation, or mismatched versions.

## Check the theme and styles

1. Check that the application loads the PDF Viewer theme stylesheet. The [getting started guide](../getting-started#import-the-required-css-styles) imports `@syncfusion/ej2-tailwind3-theme/styles/pdfviewer/index.css`, which includes dependent component styles. See the [theme documentation](https://ej2.syncfusion.com/documentation/appearance/theme) for other themes and CDN options.
2. Check that the theme version matches the `@syncfusion/ej2-pdfviewer` package version. In browser developer tools, reload the page and check **Network** for failed CSS or font requests.
3. Inspect an affected element for application styles that override the theme.

## Check requests and CSP

Check the console for CSP violations that block styles or fonts. Review each blocked resource and update the policy only when appropriate for the application. See [Resolve production deployment issues](./production-deployment-issues) for CSP guidance.

Hosting a theme locally can avoid a CDN stylesheet request, but the theme may still reference external fonts. Check the actual requests before deciding which resources to host or allow.

If the layout is correct but the document area is blank, see [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues).
