---
layout: post
title: Signature Dialog Events in Vue PDF Viewer | Syncfusion
description: Use signature dialog events in the Vue PDF Viewer to track open, close, tab change, and button clicks, and to cancel actions.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Signature Dialog Events in Vue PDF Viewer

The signature dialog opens when a user selects a signature or initial field. The Vue PDF Viewer raises events for the dialog life cycle, its buttons, and tab changes. Use them to log activity, run checks, or block an action.

## Supported signature dialog events

| Event | When it occurs | Typical use |
|---|---|---|
| [`signatureDialogCreated`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogcreated) | The dialog is created. | Inspect the dialog after creation. |
| [`signatureDialogBeforeOpen`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogbeforeopen) | Before the dialog opens. | Cancel opening. |
| [`signatureDialogAfterOpen`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogafteropen) | After the dialog opens. | Log or inspect the open dialog. |
| [`signatureDialogBeforeClose`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogbeforeclose) | Before the dialog closes. | Cancel closing. |
| [`signatureDialogAfterClose`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogafterclose) | After the dialog closes. | Log the closure. |
| [`signatureDialogCreateButtonClick`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogcreatebuttonclick) | The user selects the create button. | Cancel the create action. |
| [`signatureDialogCancelButtonClick`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogcancelbuttonclick) | The user selects the cancel button. | Cancel the default cancel action. |
| [`signatureDialogClearButtonClick`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogclearbuttonclick) | The user selects the clear button. | Cancel the clear action. |
| [`signatureDialogTabChange`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturedialogtabchange) | The user switches tabs in the dialog. | Read the previous and current tab, or cancel the change. |

## Handle the events

Bind each event on the `ejs-pdfviewer` component and add a handler in `methods`. The handlers below only log the arguments. Uncomment `args.cancel = true` to block the matching action.

{% tabs %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <div>
    <ejs-pdfviewer id="pdfViewer" ref="pdfviewer"
      :documentPath="documentPath"
      :resourceUrl="resourceUrl"
      @signatureDialogCreated="onSignatureDialogCreated"
      @signatureDialogBeforeOpen="onSignatureDialogBeforeOpen"
      @signatureDialogAfterOpen="onSignatureDialogAfterOpen"
      @signatureDialogBeforeClose="onSignatureDialogBeforeClose"
      @signatureDialogAfterClose="onSignatureDialogAfterClose"
      @signatureDialogCreateButtonClick="onSignatureDialogCreateButtonClick"
      @signatureDialogCancelButtonClick="onSignatureDialogCancelButtonClick"
      @signatureDialogClearButtonClick="onSignatureDialogClearButtonClick"
      @signatureDialogTabChange="onSignatureDialogTabChange"
      style="height:640px" />
  </div>
</template>

<script>
import {
  PdfViewerComponent,
  Toolbar,
  Magnification,
  Navigation,
  Annotation,
  TextSelection,
  TextSearch,
  FormFields,
  FormDesigner,
  PageOrganizer,
} from '@syncfusion/ej2-vue-pdfviewer';

export default {
  components: { 'ejs-pdfviewer': PdfViewerComponent },
  provide: { PdfViewer: [Toolbar, Magnification, Navigation, Annotation, TextSelection, TextSearch, FormFields, FormDesigner, PageOrganizer] },
  data() {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf',
      resourceUrl: 'https://cdn.syncfusion.com/ej2/31.1.23/dist/ej2-pdfviewer-lib',
    };
  },
  methods: {
    onSignatureDialogCreated(args) {
      console.log('signatureDialogCreated:', args);
    },
    onSignatureDialogBeforeOpen(args) {
      console.log('signatureDialogBeforeOpen:', args);
      // args.cancel = true; // Prevent the dialog from opening.
    },
    onSignatureDialogAfterOpen(args) {
      console.log('signatureDialogAfterOpen:', args);
    },
    onSignatureDialogBeforeClose(args) {
      console.log('signatureDialogBeforeClose:', args);
      // args.cancel = true; // Prevent the dialog from closing.
    },
    onSignatureDialogAfterClose(args) {
      console.log('signatureDialogAfterClose:', args);
    },
    onSignatureDialogCreateButtonClick(args) {
      console.log('signatureDialogCreateButtonClick:', args);
      // args.cancel = true; // Prevent the create action.
    },
    onSignatureDialogCancelButtonClick(args) {
      console.log('signatureDialogCancelButtonClick:', args);
      // args.cancel = true; // Prevent the default cancel action.
    },
    onSignatureDialogClearButtonClick(args) {
      console.log('signatureDialogClearButtonClick:', args);
      // args.cancel = true; // Prevent the clear action.
    },
    onSignatureDialogTabChange(args) {
      console.log('signatureDialogTabChange:', args);
      console.log('Previous tab:', args.previousTab);
      console.log('Current tab:', args.currentTab);
      // args.cancel = true; // Prevent the tab change.
    },
  },
};
</script>
{% endhighlight %}
{% endtabs %}

## Event arguments

The arguments differ by event. The following payload comes from a `signatureDialogBeforeOpen` event. Field IDs and element references change with each document and session.

```js
{
  cancel: false,
  dialogType: 'SignatureField',
  element: /* div#pdfViewer_signature_window.e-pv-signature-window */,
  fieldId: 'VE4id',
  fieldName: 'Signature1',
  name: 'signatureDialogBeforeOpen',
  pageNumber: 1
}
```

| Argument | Example | Description |
|---|---|---|
| `cancel` | `false` | Set to `true` on an event that supports cancellation to stop its action. |
| `dialogType` | `SignatureField` | Type of dialog that is open. |
| `element` | `div#pdfViewer_signature_window` | The dialog HTML element. |
| `fieldId` | `VE4id` | ID of the related field. |
| `fieldName` | `Signature1` | Name of the related field. |
| `name` | `signatureDialogBeforeOpen` | Name of the event that was raised. |
| `pageNumber` | `1` | Page that contains the related field. |

The `signatureDialogTabChange` event also provides `previousTab` and `currentTab`. Log the `args` object of each event to see its exact payload.

## Cancel an action

Set `args.cancel = true` in an event handler to stop the action that the event describes. For example, this handler stops the dialog from opening:

```js
onSignatureDialogBeforeOpen(args) {
  args.cancel = true;
}
```

The flag applies only to the event where you set it. You can cancel opening, closing, the create, cancel, and clear button actions, and tab changes. Leave `cancel` unset for the default behavior.

## See also

- [Signature and initial fit modes](./signature-initial-fit-modes)
- [Form field events](./form-field-events)
- [Fill form fields](./form-filling)
- [Events in Vue PDF Viewer](../event)
- [Signature and initial dialog settings](../how-to/signature-dialog-settings)
