---
layout: post
title: Signature and Initial Fit Modes in JavaScript (ES5) PDF Viewer | Syncfusion
description: Learn how to set the signatureFitMode and initialFitMode properties in the JavaScript (ES5) PDF Viewer to control how signatures and initials fit inside their form fields.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Signature and Initial Fit Modes in JavaScript (ES5) PDF Viewer

When a user signs or adds initials in a form field, the JavaScript (ES5) PDF Viewer must fit the drawn, typed, or uploaded image into the field bounds. The [signatureFitMode](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer#signaturefitmode) and [initialFitMode](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer#initialfitmode) properties control how that image is sized.

## Fit mode properties

| Property | Applies to | Supported values |
|---|---|---|
| `signatureFitMode` | Signature fields | `Default`, `Stretch` |
| `initialFitMode` | Initial fields | `Default`, `Stretch` |

- `Default` keeps the proportions of the signature or initial image and fits it inside the field.
- `Stretch` stretches the image to fill the full width and height of the field.

Each property works on its own. For example, you can keep signatures at `Default` and stretch initials.

## Set the fit modes

Set both properties when you create the PDF Viewer instance.

```js
var pdfviewer = new ej.pdfviewer.PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/31.1.23/dist/ej2-pdfviewer-lib',
  signatureFitMode: 'Default',
  initialFitMode: 'Stretch'
});
pdfviewer.appendTo('#PdfViewer');
```

## See also

- [Signature dialog events](./signature-dialog-events)
- [Fill form fields](./form-filling)
- [Form Designer and Toolbar](./form-designer)
- [Form field events](./form-field-events)
