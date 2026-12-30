---
layout: post
title: Missing Icons or Broken Layout in React PDF Viewer | Syncfusion
description: Resolve missing icons and layout problems in the React PDF Viewer by checking theme styles and Content Security Policy.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Missing Icons or a Broken Layout in React PDF Viewer

If the PDF Viewer renders with missing toolbar icons, without styles controls, or a broken layout, check that its theme and dependent styles are loaded. A failed stylesheet or font request, a Content Security Policy (CSP) violation, or mismatched theme and component versions can also affect the appearance.

## Check the theme import

1. Confirm that the application imports a Syncfusion theme for the PDF Viewer and its dependent components. The theme must be included in a stylesheet loaded by the application.
2. For a locally installed theme, follow the [React PDF Viewer theming guide](../theming-and-styling). Its theme package example imports the PDF Viewer `index.css`, which includes the required dependent component styles. See also the [React theme documentation](https://ej2.syncfusion.com/react/documentation/appearance/theme) for npm package and CDN options.
3. If using a CDN stylesheet, confirm that its version matches the PDF Viewer package version and that the stylesheet request succeeds.
4. Check whether application styles override the viewer's theme. Use the browser developer tools to inspect an affected element and its applied styles.

## Check requests and CSP

In the browser developer tools, reload the page and check **Network** for failed CSS or font requests. Check the console for CSP violations, including blocked styles or fonts. If a policy blocks a required resource, review the resource's origin and update the policy only as appropriate for the application. See [Resolve production deployment issues](./production-deployment-issues) for CSP guidance.

Installing the theme from npm can avoid a CDN stylesheet request, but a theme may still reference external fonts. Check the actual requests before deciding which resources must be hosted locally or allowed by CSP.

If the layout is correct but the document area is blank, see [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues).
