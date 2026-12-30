---
layout: post
title: License Warning or Watermark in React PDF Viewer | Syncfusion
description: Diagnose license warning banners and watermarks in the React PDF Viewer and its server-backed service.
platform: document-processing
control: PDF Viewer
documentation: ug
---

# Resolve a License Warning or Watermark in React PDF Viewer

A license warning can appear when a valid Syncfusion license key has not been registered or when the registered key is invalid. A licensing issue can also cause a watermark in downloaded or printed documents.

## Identify the warning

A warning that says **no valid license key has been registered** can indicate that registration is missing or that the application does not have a valid key.

![Warning that no valid Syncfusion license key has been registered](../images/license-key-not-registered.png)

A warning that says **the registered license key is invalid** indicates that the key was registered but could not be validated.

![Warning that the registered Syncfusion license key is invalid](../images/license-key-invalid.png)

## Check the React application license

1. Generate a valid key for the product edition and version used by the application. See [Generate a Document Solutions license key](https://help.syncfusion.com/document-processing/licensing/how-to-generate).
2. Register the key before initializing Syncfusion components. Use the [React license registration guide](https://ej2.syncfusion.com/react/documentation/licensing/license-key-registration) for the React application; it describes registration in the project and license activation using the CLI.
3. If the registered key is invalid, verify that it was copied correctly and is valid for the installed product edition and version. For an evaluation key, also check whether the trial has expired. See [licensing errors](https://help.syncfusion.com/document-processing/licensing/licensing-errors).
4. Rebuild and redeploy the application if its license configuration has changed, then check the warning and the downloaded or printed document again.

## Check the server-backed service

If the viewer uses a server-backed service, check the Syncfusion package versions in both the React application and the service, and keep the client and server versions aligned. Register a valid key for the relevant product edition and version in each application using its platform-specific instructions. The server may require a different key or registration method from the React client; do not assume that the same key applies to both.

See [Register a license key in a Document Solutions application](https://help.syncfusion.com/document-processing/licensing/how-to-register-in-an-application) for server-side registration guidance, and [Getting started with the server-backed PDF Viewer](../getting-started-with-server-backed) for the service setup.
