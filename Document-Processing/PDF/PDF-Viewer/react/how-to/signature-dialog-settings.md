---
layout: post
title: Configure Signature and Initial Dialog Settings in React PDF | Syncfusion
description: Configure dialog tabs and save signature checkbox behavior for signature fields, initial fields, and handwritten signatures in React PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# How to Configure Signature and Initial Dialog Settings in React PDF Viewer

You can customize the signature and initial dialogs for signature fields, initial fields, and handwritten signatures in the Syncfusion<sup style="font-size:70%">&reg;</sup> React PDF Viewer. Use [signatureDialogSettings](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#signaturedialogsettings) and [initialDialogSettings](https://ej2.syncfusion.com/react/documentation/api/pdfviewer/index-default#initialdialogsettings) to control the visible tabs and the Save Signature checkbox behavior.

## Dialog settings properties

The `signatureDialogSettings` and `initialDialogSettings` objects support the following options:

- **displayMode**: Controls which tabs appear in the dialog using `DisplayMode` flags (`DisplayMode.Draw`, `DisplayMode.Text`, `DisplayMode.Upload`). Combine flags with the bitwise OR (`|`) operator, and omit any flag to hide that tab (for example, omit `DisplayMode.Upload` and `DisplayMode.Text` to show only the Draw tab).
- **hideSaveSignature**: When set to `true`, hides the Save Signature checkbox from the dialog.
- **saveSignature** and **enableSaveSignature**: Control the initial state and interactivity of the Save Signature checkbox, as shown in the table below.

| `saveSignature` | `enableSaveSignature` | Checkbox State | Saving Behavior |
|---|---|---|---|
| `true` | `true` | Checked and enabled | Save the signature or initial |
| `true` | `false` | Checked and disabled | Save the signature or initial |
| `false` | `true` | Unchecked and enabled | Save only if the user checks it |
| `false` | `false` | Unchecked and disabled | Do not save |

## Configure dialog settings in React

**Step 1:** Follow the [Getting Started](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/react/getting-started) guide to set up a React PDF Viewer application.

**Step 2:** Configure `signatureFieldSettings`, `initialFieldSettings`, and `handWrittenSignatureSettings` with your dialog settings.

{% tabs %}
{% highlight js tabtitle="Standalone" %}
{% raw %}

import {
  PdfViewerComponent,
  Toolbar,
  Magnification,
  Navigation,
  LinkAnnotation,
  BookmarkView,
  ThumbnailView,
  Print,
  TextSelection,
  Annotation,
  TextSearch,
  FormFields,
  FormDesigner,
  PageOrganizer,
  Inject,
  DisplayMode
} from '@syncfusion/ej2-react-pdfviewer';

export default function App() {

  const dialogSettings = {
    displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload,
    hideSaveSignature: false,
    saveSignature: true,
    enableSaveSignature: false
  };

  // Signature Field Settings
  const signatureFieldSettings = {
    signatureDialogSettings: { ...dialogSettings }
  };

  // Initial Field Settings
  const initialFieldSettings = {
    initialDialogSettings: { ...dialogSettings }
  };

  // Handwritten Signature and Initial Settings
  const handWrittenSignatureSettings = {
    signatureDialogSettings: { ...dialogSettings },
    initialDialogSettings: { ...dialogSettings }
  };

  return (
    <PdfViewerComponent
      id="container"
      documentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
      resourceUrl="https://cdn.syncfusion.com/ej2/34.1.29/dist/ej2-pdfviewer-lib"
      signatureFieldSettings={signatureFieldSettings}
      initialFieldSettings={initialFieldSettings}
      handWrittenSignatureSettings={handWrittenSignatureSettings}
      style={{ height: '100vh' }}
    >
      <Inject
        services={[
          Toolbar,
          Magnification,
          Navigation,
          Annotation,
          LinkAnnotation,
          BookmarkView,
          ThumbnailView,
          Print,
          TextSelection,
          TextSearch,
          FormFields,
          FormDesigner,
          PageOrganizer
        ]}
      />
    </PdfViewerComponent>
  );
}

{% endraw %}
{% endhighlight %}
{% endtabs %}

## See also

- [Signature Dialog events](/document-processing/pdf/pdf-viewer/react/forms/signature-dialog-events)
- [Signature and initial fit modes](/document-processing/pdf/pdf-viewer/react/forms/signature-initial-fit-modes)
- [Forms overview](/document-processing/pdf/pdf-viewer/react/forms/overview)
- [Handwritten Signature](/document-processing/pdf/pdf-viewer/react/annotation/signature-annotation)

