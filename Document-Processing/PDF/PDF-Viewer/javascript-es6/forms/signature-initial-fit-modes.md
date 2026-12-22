---
layout: post
title: Signature Fit Modes in JavaScript (ES6) PDF Viewer | Syncfusion
description: Set signatureFitMode and initialFitMode in the JavaScript (ES6) PDF Viewer to control how signatures and initials fit in form fields.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Signature and Initial Fit Modes in JavaScript (ES6) PDF Viewer

When a user signs or adds initials in a form field, the JavaScript (ES6) PDF Viewer must fit the drawn, typed, or uploaded image into the field bounds. The [signatureFitMode](https://ej2.syncfusion.com/documentation/api/pdfviewer#signaturefitmode) and [initialFitMode](https://ej2.syncfusion.com/documentation/api/pdfviewer#initialfitmode) properties control how that image is sized.

## Fit mode properties

| Property | Applies to | Supported values |
|---|---|---|
| `signatureFitMode` | Signature fields | `Default`, `Stretch` |
| `initialFitMode` | Initial fields | `Default`, `Stretch` |

- `Default` keeps the proportions of the signature or initial image and fits it inside the field.
- `Stretch` stretches the image to fill the full width and height of the field.

Each property works on its own. For example, you can keep signatures at `Default` and stretch initials.

![Signature and initial field fit mode](../images/signature-initial-fit-mode.png)

## Set the fit modes

Set both properties when you create the PDF Viewer instance.

```ts
import { PdfViewer, Toolbar, Magnification, Navigation, Annotation, TextSelection, TextSearch, FormFields, FormDesigner } from '@syncfusion/ej2-pdfviewer';

PdfViewer.Inject(Toolbar, Magnification, Navigation, Annotation, TextSelection, TextSearch, FormFields, FormDesigner);

const pdfviewer = new PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/31.1.23/dist/ej2-pdfviewer-lib',
  signatureFitMode: 'Default',
  initialFitMode: 'Stretch',
});
pdfviewer.appendTo('#PdfViewer');
```

## See also

- [Signature dialog events](./signature-dialog-events)
- [Fill form fields](./form-filling)
- [Form Designer and Toolbar](./form-designer)
- [Form field events](./form-field-events)
- [Signature and initial dialog settings](../how-to/signature-dialog-settings)
