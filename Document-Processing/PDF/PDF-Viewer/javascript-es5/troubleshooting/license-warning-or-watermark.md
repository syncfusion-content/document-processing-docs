---
layout: post
title: License Warning or Watermark in JavaScript (ES5) PDF Viewer | Syncfusion
description: Diagnose license warnings and watermarks in the viewer and server-backed service in the JavaScript (ES5) PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve a License Warning or Watermark in JavaScript (ES5) PDF Viewer

A license warning can appear when a valid Syncfusion license key is missing or invalid. A licensing issue can also cause a watermark in downloaded or printed documents.

## Identify the warning

A warning that says **no valid license key has been registered** can indicate missing registration or a missing valid key.

![Warning that no valid Syncfusion license key has been registered](../images/license-key-not-registered.png)

A warning that says **the registered license key is invalid** means the registered key could not be validated.

![Warning that the registered Syncfusion license key is invalid](../images/license-key-invalid.png)

## Check the client license

1. Generate a key for the product edition, platform, and version used by the application. See [Generate a JavaScript (ES5) license key](https://ej2.syncfusion.com/javascript/documentation/licensing/license-key-generation).
2. Register the key after the EJ2 script loads and before initializing the viewer. Follow the [JavaScript (ES5) license registration guide](https://ej2.syncfusion.com/javascript/documentation/licensing/license-key-registration).
3. If the key is invalid, check its version and edition, and whether an evaluation key has expired. See [licensing errors](https://help.syncfusion.com/document-processing/licensing/licensing-errors).
4. Rebuild and redeploy after changing the license configuration. Check the warning and the downloaded or printed document again.

## Check the server-backed service

For a server-backed viewer, check the Syncfusion package versions in both the client and service and keep them aligned. Register a valid key for the product edition and version in each application using its platform-specific instructions. The server may need a different key or registration method; do not assume the client key applies to it.

See [Register a license key in a Document Solutions application](https://help.syncfusion.com/document-processing/licensing/how-to-register-in-an-application) for server registration and [Getting started with the server-backed viewer](../getting-started-with-server-backed) for service setup.
