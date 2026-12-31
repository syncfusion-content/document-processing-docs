---
layout: post
title: License Warning or Watermark in ASP.NET Core PDF Viewer | Syncfusion
description: Diagnose license warnings and watermarks in the ASP.NET Core PDF Viewer and its server-backed service.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve a License Warning or Watermark in ASP.NET Core PDF Viewer

A license warning can indicate missing or invalid registration. A licensing issue can also cause a watermark in a downloaded or printed document.

## Identify the warning

A warning that says **no valid license key has been registered** can indicate missing registration or an invalid key.

![Warning that no valid Syncfusion license key has been registered](../images/license-key-not-registered.png)

A warning that says **the registered license key is invalid** indicates that the registered key could not be validated.

![Warning that the registered Syncfusion license key is invalid](../images/license-key-invalid.png)

Warning wording can vary by product and version. Check the browser console and server logs to identify the application that produced it.

## Check the viewer application license

1. Check the installed `Syncfusion.EJ2.AspNet.Core` version and follow the [ASP.NET Core licensing guidance](https://ej2.syncfusion.com/aspnetcore/documentation/licensing/overview) for a key valid for the product, platform, edition, and release in use. See [Generate a Document Solutions license key](https://help.syncfusion.com/document-processing/licensing/how-to-generate). Check the trial expiration date when applicable.
2. Register the appropriate license before initializing Syncfusion controls. For NuGet-based applications, check registration in application startup and the deployed configuration. Supply the key through a secure configuration source; do not commit it to source code or logs.
3. Check that the deployed application uses the intended license and matching Syncfusion script and NuGet versions. Restart or redeploy after changing configuration, then check the warning and the downloaded or printed document again.

## Check the server-backed service license

If the viewer uses a server-backed service, check the `Syncfusion.EJ2.PdfViewer.AspNet.Core` version and its dependencies, along with the client script and wrapper versions. Keep compatible releases aligned. Register a valid license for the service's product, platform, and version before its Syncfusion components initialize. Follow the [Document Solutions application registration guide](https://help.syncfusion.com/document-processing/licensing/how-to-register-in-an-application) for the server-side registration method.

The viewer application and service may need different keys or registration methods; do not assume one key applies to both. If they run in the same application, verify that its registration covers each product in use. Keep all license keys out of source control and diagnostic logs. See [server-backed setup](../getting-started-with-server-backed).
