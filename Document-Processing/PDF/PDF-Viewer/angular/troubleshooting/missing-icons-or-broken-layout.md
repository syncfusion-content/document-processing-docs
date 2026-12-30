---
layout: post
title: Missing Icons or Broken Layout in Angular PDF Viewer | Syncfusion
description: Resolve missing icons and layout issues in the Angular PDF Viewer by checking theme styles, fonts, and CSP.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Missing Icons or a Broken Layout in Angular PDF Viewer

If toolbar icons are missing or controls appear without styles, check the theme and its dependent styles. Failed stylesheet or font requests, CSP violations, and mismatched theme and component versions can also affect the layout.

## Check the theme import

1. Import the PDF Viewer theme in the global `src/styles.css` file. The [Angular theming guide](../theming-and-styling) uses the `@syncfusion/ej2-tailwind3-theme` package; its PDF Viewer `index.css` includes dependent component styles.
2. Confirm that the theme stylesheet is included in the deployed application. If you use a CDN stylesheet, check that its version matches the viewer package version and that its request succeeds.
3. Inspect an affected element in browser developer tools. Check whether application styles override the viewer's theme.

## Check requests and CSP

Reload the page with browser developer tools open. Check **Network** for failed CSS or font requests and the console for CSP violations. Review a blocked resource and its origin before changing the policy. See [production deployment issues](./production-deployment-issues) for CSP guidance.

An npm theme can avoid a CDN stylesheet request, but it may still reference external fonts. Check actual requests before choosing which resources to host locally or permit in CSP.

If the layout is correct but the document area is blank, see [PDFium resource loading issues](./pdfium-resource-loading-issues).
