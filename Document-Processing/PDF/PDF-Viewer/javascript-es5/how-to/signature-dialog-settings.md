---
layout: post
title: Configure Signature and Initial Dialog Settings in JavaScript | Syncfusion
description: Configure dialog tabs and save signature checkbox behavior for signature fields, initial fields, and handwritten signatures in JavaScript (ES5) PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# How to Configure Signature and Initial Dialog Settings in JavaScript (ES5) PDF Viewer

You can customize the signature and initial dialogs for signature fields, initial fields, and handwritten signatures in the Syncfusion<sup style="font-size:70%">&reg;</sup> JavaScript (ES5) PDF Viewer. Use [signatureDialogSettings](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#signaturedialogsettings) and [initialDialogSettings](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#initialdialogsettings) to control the visible tabs and the Save Signature checkbox behavior.

## Dialog settings properties

The `signatureDialogSettings` and `initialDialogSettings` objects support the following options:

- **displayMode**: Controls which tabs appear in the dialog using `ej.pdfviewer.DisplayMode` flags (`ej.pdfviewer.DisplayMode.Draw`, `ej.pdfviewer.DisplayMode.Text`, `ej.pdfviewer.DisplayMode.Upload`). Combine flags with the bitwise OR (`|`) operator, and omit any flag to hide that tab (for example, omit `ej.pdfviewer.DisplayMode.Upload` and `ej.pdfviewer.DisplayMode.Text` to show only the Draw tab).
- **hideSaveSignature**: When set to `true`, hides the Save Signature checkbox from the dialog.
- **saveSignature** and **enableSaveSignature**: Control the initial state and interactivity of the Save Signature checkbox, as shown in the table below.

| `saveSignature` | `enableSaveSignature` | Checkbox State | Saving Behavior |
|---|---|---|---|
| `true` | `true` | Checked and enabled | Save the signature or initial |
| `true` | `false` | Checked and disabled | Save the signature or initial |
| `false` | `true` | Unchecked and enabled | Save only if the user checks it |
| `false` | `false` | Unchecked and disabled | Do not save |

## Configure dialog settings in JavaScript (ES5)

**Step 1:** Follow the [Getting Started](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/javascript-es5/getting-started) guide to set up a JavaScript (ES5) PDF Viewer application.

**Step 2:** Configure `signatureFieldSettings`, `initialFieldSettings`, and `handWrittenSignatureSettings` with your dialog settings.

{% tabs %}
{% highlight js tabtitle="Standalone" %}

ej.pdfviewer.PdfViewer.Inject(
  ej.pdfviewer.Toolbar,
  ej.pdfviewer.Magnification,
  ej.pdfviewer.Navigation,
  ej.pdfviewer.Annotation,
  ej.pdfviewer.LinkAnnotation,
  ej.pdfviewer.BookmarkView,
  ej.pdfviewer.ThumbnailView,
  ej.pdfviewer.Print,
  ej.pdfviewer.TextSelection,
  ej.pdfviewer.TextSearch,
  ej.pdfviewer.FormFields,
  ej.pdfviewer.FormDesigner,
  ej.pdfviewer.PageOrganizer
);

var dialogSettings = {
  displayMode:
    ej.pdfviewer.DisplayMode.Draw |
    ej.pdfviewer.DisplayMode.Text |
    ej.pdfviewer.DisplayMode.Upload,
  hideSaveSignature: false,
  saveSignature: true,
  enableSaveSignature: false
};

var pdfviewer = new ej.pdfviewer.PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/34.1.29/dist/ej2-pdfviewer-lib',
  signatureFieldSettings: {
    signatureDialogSettings: dialogSettings
  },
  initialFieldSettings: {
    initialDialogSettings: dialogSettings
  },
  handWrittenSignatureSettings: {
    signatureDialogSettings: dialogSettings,
    initialDialogSettings: dialogSettings
  }
});

pdfviewer.appendTo('#PdfViewer');

{% endhighlight %}
{% endtabs %}

## See also

- [Signature Dialog events](/document-processing/pdf/pdf-viewer/javascript-es5/forms/signature-dialog-events)
- [Signature and initial fit modes](/document-processing/pdf/pdf-viewer/javascript-es5/forms/signature-initial-fit-modes)
- [Forms overview](/document-processing/pdf/pdf-viewer/javascript-es5/forms/overview)
- [Handwritten Signature](/document-processing/pdf/pdf-viewer/javascript-es5/annotations/signature-annotation)
