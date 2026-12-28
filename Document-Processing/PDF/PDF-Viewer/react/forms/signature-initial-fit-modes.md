---
layout: post
title: Signature and Initial Fit Modes in React PDF Viewer | Syncfusion
description: Learn how to set the signatureFitMode and initialFitMode properties in the React PDF Viewer to control how signatures and initials fit inside their form fields.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Signature and Initial Fit Modes in React PDF Viewer

When a user signs or adds initials in a form field, the React PDF Viewer must fit the drawn, typed, or uploaded image into the field bounds. The [signatureFitMode](https://ej2.syncfusion.com/react/documentation/api/pdfviewer#signaturefitmode) and [initialFitMode](https://ej2.syncfusion.com/react/documentation/api/pdfviewer#initialfitmode) properties control how that image is sized.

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

Set both properties on the `PdfViewerComponent`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import './index.css';

import {
  PdfViewerComponent,
  Toolbar,
  Magnification,
  Navigation,
  LinkAnnotation,
  BookmarkView,
  ThumbnailView,
  TextSelection,
  TextSearch,
  Print,
  Annotation,
  FormDesigner,
  FormFields,
  Inject
} from '@syncfusion/ej2-react-pdfviewer';

function App(): JSX.Element {
  return (
    <div className="control-section">
      <PdfViewerComponent
        id="pdfViewer"
        documentPath="https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf"
        resourceUrl="https://cdn.syncfusion.com/ej2/31.1.23/dist/ej2-pdfviewer-lib"
        signatureFitMode="Default"
        initialFitMode="Stretch"
        style={{ height: '640px', width: '100%' }}
      >
        <Inject
          services={[
            Toolbar,
            Magnification,
            Navigation,
            LinkAnnotation,
            BookmarkView,
            ThumbnailView,
            TextSelection,
            TextSearch,
            Print,
            Annotation,
            FormDesigner,
            FormFields
          ]}
        />
      </PdfViewerComponent>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('sample') as HTMLElement);
root.render(<App />);
{% endhighlight %}
{% endtabs %}

## See also

- [Signature dialog events](./signature-dialog-events)
- [Fill form fields](./form-filling)
- [Form Designer and Toolbar](./form-designer)
- [Form field events](./form-field-events)
- [Signature and initial dialog settings](../how-to/signature-dialog-settings)
