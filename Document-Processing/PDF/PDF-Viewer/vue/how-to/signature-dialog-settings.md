---
layout: post
title: Signature and Initial Dialog Settings in Vue | Syncfusion
description: Configure dialog tabs and save signature checkbox behavior for signature fields, initial fields, and handwritten signatures in Vue PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Signature and Initial Dialog Settings in Vue PDF Viewer

You can customize the signature and initial dialogs for signature fields, initial fields, and handwritten signatures in the Syncfusion<sup style="font-size:70%">&reg;</sup> Vue PDF Viewer. Use [signatureDialogSettings](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#signaturedialogsettings) and [initialDialogSettings](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#initialdialogsettings) to control the visible tabs and the Save Signature checkbox behavior.

## Dialog settings properties

The `signatureDialogSettings` and `initialDialogSettings` objects support the following options:

- **displayMode**: Controls which tabs appear in the dialog using `DisplayMode` flags (`DisplayMode.Draw`, `DisplayMode.Text`, `DisplayMode.Upload`). Combine flags with the bitwise OR (`|`) operator, and omit any flag to hide that tab (for example, omit `DisplayMode.Upload` and `DisplayMode.Text` to show only the Draw tab).
- **hideSaveSignature**: When set to `true`, hides the Save Signature checkbox from the dialog.
- **isSaveSignatureChecked** and **enableSaveSignature**: Control the initial state and interactivity of the Save Signature checkbox, as shown in the table below.

| `isSaveSignatureChecked` | `enableSaveSignature` | Checkbox State | Saving Behavior |
|---|---|---|---|
| `true` | `true` | Checked and enabled | Save the signature or initial |
| `true` | `false` | Checked and disabled | Save the signature or initial |
| `false` | `true` | Unchecked and enabled | Save only if the user checks it |
| `false` | `false` | Unchecked and disabled | Do not save |

## Configure dialog settings in Vue

**Step 1:** Follow the [Getting Started](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/vue/getting-started) guide to set up a Vue PDF Viewer application.

**Step 2:** Configure `signatureFieldSettings`, `initialFieldSettings`, and `handWrittenSignatureSettings` with your dialog settings.

{% tabs %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
  <ejs-pdfviewer
    id="pdfViewer"
    :documentPath="documentPath"
    :resourceUrl="resourceUrl"
    :signatureFieldSettings="signatureFieldSettings"
    :initialFieldSettings="initialFieldSettings"
    :handWrittenSignatureSettings="handWrittenSignatureSettings"
    style="height: 100vh"
  />
</template>

<script>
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
  TextSearch,
  Annotation,
  FormFields,
  FormDesigner,
  PageOrganizer,
  DisplayMode
} from '@syncfusion/ej2-vue-pdfviewer';

const dialogSettings = {
  displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload,
  hideSaveSignature: false,
  isSaveSignatureChecked: true,
  enableSaveSignature: false
};

export default {
  components: { 'ejs-pdfviewer': PdfViewerComponent },
  provide: {
    PdfViewer: [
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
    ]
  },
  data() {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
      resourceUrl: 'https://cdn.syncfusion.com/ej2/34.1.29/dist/ej2-pdfviewer-lib',
      signatureFieldSettings: {
        signatureDialogSettings: { ...dialogSettings }
      },
      initialFieldSettings: {
        initialDialogSettings: { ...dialogSettings }
      },
      handWrittenSignatureSettings: {
        signatureDialogSettings: { ...dialogSettings },
        initialDialogSettings: { ...dialogSettings }
      }
    };
  }
};
</script>

{% endhighlight %}
{% endtabs %}

## See also

- [Signature Dialog events](../forms/signature-dialog-events)
- [Signature and initial fit modes](../forms/signature-initial-fit-modes)
- [Forms overview](../forms/overview)
- [Handwritten Signature](../annotation/signature-annotation)
