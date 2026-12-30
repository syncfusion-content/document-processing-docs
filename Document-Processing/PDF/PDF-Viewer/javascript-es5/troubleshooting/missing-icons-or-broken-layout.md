---
layout: post
title: Missing Icons or Broken Layout in JavaScript (ES5) PDF Viewer | Syncfusion
description: Resolve missing icons and layout problems by checking themes and Content Security Policy in the JavaScript (ES5) PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Missing Icons or a Broken Layout in JavaScript (ES5) PDF Viewer

Missing toolbar icons, unstyled controls, or a broken layout can result from a missing theme, failed font request, CSP violation, or mismatched versions.

## Check the theme and styles

1. Check the stylesheet in the page. The [getting started guide](../getting-started) uses the versioned `@syncfusion/ej2-material-theme` CDN stylesheet for the PDF Viewer, including its dependencies. For local files, include the viewer and dependent component styles, or use the combined stylesheet described in [Use local script and style references](../how-to/use-local-script-and-style-references).
2. Check that the stylesheet and script versions match. In browser developer tools, reload the page and check **Network** for failed CSS or font requests.
3. Inspect an affected element for application styles that override the theme. See [Style and appearance](../style-and-appearance/style-and-appearance) for viewer CSS examples.

## Check requests and CSP

Check the console for CSP violations that block styles or fonts. Review each blocked resource and update the policy only when appropriate for the application. See [Resolve production deployment issues](./production-deployment-issues) for CSP guidance.

Hosting a theme locally can avoid a CDN stylesheet request, but the theme may still reference external fonts. Check the actual requests before deciding which resources to host or allow.

If the layout is correct but the document area is blank, see [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues).
