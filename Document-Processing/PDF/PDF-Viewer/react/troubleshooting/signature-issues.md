---
layout: post
title: Signature Not Added or Looks Wrong in React PDF Viewer | Syncfusion
description: Troubleshoot handwritten signatures and initials that cannot be added, look stretched, or change after saving in the React PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Signature Problems in React PDF Viewer

Use this page when users cannot add a handwritten signature or initial, or when a signature looks different after it is placed or saved. For digital signature validation, see [Validate digital signatures](../digital-signature/validate-digital-signatures).

## A signature cannot be added

1. Inject the `Toolbar`, `Annotation` and `FormFields` modules. The signature tool lives in the toolbar, and signature fields need `FormFields`. See [Feature modules](../feature-module).
2. Check that `enableHandwrittenSignature` is not `false`. Its default is `true`.
3. Check `readOnlySettings`. `annotations: true` blocks signature annotations, and `formFields: true` blocks signature fields. See [Read-only mode](../how-to/read-only-settings).
4. Check the field. A signature field with `isReadOnly: true` cannot be signed.
5. Check which tabs the dialog offers. `signatureDialogSettings.displayMode` combines `DisplayMode.Draw`, `DisplayMode.Text` and `DisplayMode.Upload`. A flag that you leave out hides that tab. See [Signature dialog settings](../how-to/signature-dialog-settings).
6. Check `handWrittenSignatureSettings.signatureItem`. It lists the items the user can add, `Signature` and `Initial`.

## A signature looks stretched or too small

1. Check the fit mode. `signatureFitMode` and `initialFitMode` accept `Default` and `Stretch`. `Default` keeps the proportions of the image and fits it inside the field. `Stretch` fills the whole field, which distorts an image that has a different shape. See [Signature and initial fit modes](../forms/signature-initial-fit-modes).
2. Check the size. `handWrittenSignatureSettings` has `width`, `height`, `thickness`, `opacity` and `strokeColor`. A low `opacity` or `thickness` makes the signature faint.
3. Check the annotation interaction settings. `handWrittenSignatureSettings.allowedInteractions` controls whether users can move or resize a signature after it is placed.

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import {
  PdfViewerComponent, Inject, Toolbar, Annotation, TextSelection, FormFields, FormDesigner, DisplayMode
} from '@syncfusion/ej2-react-pdfviewer';

function App() {
  return (
    <PdfViewerComponent
      id="container"
      documentPath="https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf"
      resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
      signatureFitMode="Default"
      handWrittenSignatureSettings={{
        width: 150,
        height: 100,
        thickness: 2,
        opacity: 1,
        signatureDialogSettings: {
          displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload
        }
      }}
      style={{ height: '640px' }}>
      <Inject services={[Toolbar, Annotation, TextSelection, FormFields, FormDesigner]} />
    </PdfViewerComponent>
  );
}

ReactDOM.createRoot(document.getElementById('sample')).render(<App />);
{% endraw %}
{% endhighlight %}
{% endtabs %}

## A signature looks wrong after saving

1. Download the file and open it in another PDF reader to see whether the signature is in the file. A signature that you see only in the viewer was not saved. See [Resolve a downloaded file that is missing changes](./downloaded-file-missing-changes).
2. Check `annotationSettings.skipDownload`. When it is `true`, annotations are left out of the downloaded file.
3. Flatten the document if you need a signature that cannot be edited later. See [Flatten form fields](../forms/flatten-form-fields) and [Flatten annotations](../annotation/flatten-annotation).
4. To check a digital signature after you save, see [Validate digital signatures](../digital-signature/validate-digital-signatures).

## See also

* [Signature annotation](../annotation/signature-annotation)
* [Signature dialog events](../forms/signature-dialog-events)
* [Customize signature appearance](../digital-signature/customize-signature-appearance)
* [Signature workflow](../digital-signature/signature-workflow)
