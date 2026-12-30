---
layout: post
title: Missing Icons or a Broken Layout in ASP.NET Core PDF Viewer | Syncfusion
description: Fix missing icons and layout issues in the ASP.NET Core PDF Viewer by checking styles and resources.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve Missing Icons or a Broken Layout in ASP.NET Core PDF Viewer

Missing toolbar icons, unstyled controls, or a broken layout can result from a missing theme, failed font request, or mismatched versions.

## Check the theme and scripts

1. Check `Pages/Shared/_Layout.cshtml` for a Syncfusion theme stylesheet and `ej2.min.js`. The [getting started guide](../getting-started) uses the versioned Syncfusion CDN and the Fluent theme. Ensure that the stylesheet covers the viewer and its dependent controls.
2. Compare the stylesheet and script versions with the installed `Syncfusion.EJ2.AspNet.Core` NuGet package. Use matching releases and check that both requests succeed. For local files, follow [Use local resources](../how-to/local-resources).
3. Confirm that `<ejs-scripts></ejs-scripts>` is registered at the end of the layout body. Check the console for script errors and use developer tools to inspect application CSS that may override the viewer theme.

## Check requests and CSP

Reload the page with the browser **Network** panel open and inspect failed CSS and font requests. Check the console for Content Security Policy (CSP) violations. Permit only the required sources after reviewing the policy. Local styles can still reference external fonts, so inspect the requests rather than assuming every font is local. See [production deployment issues](./production-deployment-issues) for CSP guidance.

If the layout is correct but the document area is blank, see [PDFium resource loading issues](./pdfium-resource-loading-issues) for standalone mode and [document loading issues](./document-loading-issues).
