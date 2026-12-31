---
layout: post
title: Password-Protected or Corrupted PDF Fails to Open in ASP.NET Core PDF Viewer | Syncfusion
description: Resolve password-protected and corrupted PDF files that fail to open in the ASP.NET Core PDF Viewer by entering the password, checking the file path, or repairing the document.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve a Password-Protected or Corrupted PDF That Fails to Open

A PDF can fail to open for three reasons: the browser cannot reach the file, the file needs a password, or the file structure is damaged. Check them in this order.

## Check that the document path is accessible

1. Open the `documentPath` URL directly in the browser. The PDF must download or display.
2. If the request fails, correct the path. The file must be served by a web server the browser can reach.
3. Check the console for CORS errors when the file is on another origin.

## Open a password-protected PDF

The viewer shows the message "This document is password protected. Enter a correct password to open the respective PDF." Enter the password in the dialog to open the file.

To open the file from code, pass the password as the second argument of the `load` method.

```js
viewer.load(documentUrl, 'password');
```

See [Load password-protected PDFs](../document-handling/load-password-pdf) for a complete example.

## Repair a corrupted PDF

If the file structure is damaged, the viewer cannot open it. Repair the document and save it before loading it again.

- [Open a corrupted PDF document](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/open-pdf-file#opening-a-corrupted-pdf-document)
- [Find a corrupted PDF document](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/working-with-document#find-corrupted-pdf-document)

## See also

- [Resolve document loading issues](./document-loading-issues)
- [Resolve PDFium resource loading issues](./pdfium-resource-loading-issues)
