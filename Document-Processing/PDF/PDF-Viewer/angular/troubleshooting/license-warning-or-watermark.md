---
layout: post
title: License Warning or Watermark in Angular PDF Viewer | Syncfusion
description: Resolve license warnings and watermarks in the Angular PDF Viewer by checking license registration and server settings.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve a License Warning or Watermark in Angular PDF Viewer

A warning can appear when a valid Syncfusion license key has not been registered or when the registered key is invalid. A licensing issue can also cause a watermark in downloaded or printed documents.

## Identify the warning

A **no valid license key has been registered** warning can indicate missing registration or an invalid key.

![Warning that no valid Syncfusion license key has been registered](../images/license-key-not-registered.png)

A **registered license key is invalid** warning indicates that a registered key could not be validated.

![Warning that the registered Syncfusion license key is invalid](../images/license-key-invalid.png)

## Check the Angular application license

1. Generate a valid key for the product edition and version used by the application. See [Generate a Document Solutions license key](https://help.syncfusion.com/document-processing/licensing/how-to-generate).
2. Register the key before initializing Syncfusion components. The [Angular license registration guide](https://ej2.syncfusion.com/angular/documentation/licensing/license-key-registration) describes project registration and CLI activation.
3. If the key is invalid, check that it was copied correctly and is valid for the installed edition and version. For an evaluation key, check whether the trial has expired. See [licensing errors](https://help.syncfusion.com/document-processing/licensing/licensing-errors).
4. Rebuild and redeploy after changing the license configuration. Check the warning and downloaded or printed document again.

## Check the server-backed service

If the viewer uses a server-backed service, check the Syncfusion package versions in both the Angular application and the service and keep them aligned. Register a valid key for the relevant product edition and version in each application using its platform-specific instructions. The service may require a different key or registration method from the client; do not assume the same key applies to both.

See [Register a license key in a Document Solutions application](https://help.syncfusion.com/document-processing/licensing/how-to-register-in-an-application) for server-side guidance and [Getting started with the server-backed PDF Viewer](../getting-started-with-server-backed) for service setup.
