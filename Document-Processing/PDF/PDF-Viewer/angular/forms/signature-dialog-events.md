---
layout: post
title: Signature Dialog Events in Angular PDF Viewer | Syncfusion
description: Use the signature dialog events in the Angular PDF Viewer to track when the signature dialog opens, closes, changes tabs, or handles button clicks, and to cancel those actions.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Signature Dialog Events in Angular PDF Viewer

The signature dialog opens when a user selects a signature or initial field. The Angular PDF Viewer raises events for the dialog life cycle, its buttons, and tab changes. Use them to log activity, run checks, or block an action.

## Supported signature dialog events

| Event | When it occurs | Typical use |
|---|---|---|
| [`signatureDialogCreated`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogcreated) | The dialog is created. | Inspect the dialog after creation. |
| [`signatureDialogBeforeOpen`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogbeforeopen) | Before the dialog opens. | Cancel opening. |
| [`signatureDialogAfterOpen`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogafteropen) | After the dialog opens. | Log or inspect the open dialog. |
| [`signatureDialogBeforeClose`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogbeforeclose) | Before the dialog closes. | Cancel closing. |
| [`signatureDialogAfterClose`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogafterclose) | After the dialog closes. | Log the closure. |
| [`signatureDialogCreateButtonClick`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogcreatebuttonclick) | The user selects the create button. | Cancel the create action. |
| [`signatureDialogCancelButtonClick`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogcancelbuttonclick) | The user selects the cancel button. | Cancel the default cancel action. |
| [`signatureDialogClearButtonClick`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogclearbuttonclick) | The user selects the clear button. | Cancel the clear action. |
| [`signatureDialogTabChange`](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer#signaturedialogtabchange) | The user switches tabs in the dialog. | Read the previous and current tab, or cancel the change. |

## Handle the events

Bind each event on the `ejs-pdfviewer` component and add a handler in the class. The handlers below only log the arguments. Uncomment `args.cancel = true` to block the matching action.

{% tabs %}
{% highlight ts tabtitle="Standalone" %}
import { Component } from '@angular/core';
import {
  PdfViewerModule,
  ToolbarService,
  MagnificationService,
  NavigationService,
  AnnotationService,
  TextSelectionService,
  TextSearchService,
  FormFieldsService,
  FormDesignerService,
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PdfViewerModule],
  template: `
    <div class="content-wrapper">
      <ejs-pdfviewer
        id="pdfViewer"
        [documentPath]="documentPath"
        [resourceUrl]="resourceUrl"
        (signatureDialogCreated)="onSignatureDialogCreated($event)"
        (signatureDialogBeforeOpen)="onSignatureDialogBeforeOpen($event)"
        (signatureDialogAfterOpen)="onSignatureDialogAfterOpen($event)"
        (signatureDialogBeforeClose)="onSignatureDialogBeforeClose($event)"
        (signatureDialogAfterClose)="onSignatureDialogAfterClose($event)"
        (signatureDialogCreateButtonClick)="onSignatureDialogCreateButtonClick($event)"
        (signatureDialogCancelButtonClick)="onSignatureDialogCancelButtonClick($event)"
        (signatureDialogClearButtonClick)="onSignatureDialogClearButtonClick($event)"
        (signatureDialogTabChange)="onSignatureDialogTabChange($event)"
        style="height: 640px; display: block;">
      </ejs-pdfviewer>
    </div>
  `,
  providers: [
    ToolbarService,
    MagnificationService,
    NavigationService,
    AnnotationService,
    TextSelectionService,
    TextSearchService,
    FormFieldsService,
    FormDesignerService,
  ],
})
export class AppComponent {
  public documentPath = 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf';
  public resourceUrl = 'https://cdn.syncfusion.com/ej2/31.1.23/dist/ej2-pdfviewer-lib';

  public onSignatureDialogCreated(args: any): void {
    console.log('signatureDialogCreated:', args);
  }

  public onSignatureDialogBeforeOpen(args: any): void {
    console.log('signatureDialogBeforeOpen:', args);
    // args.cancel = true; // Prevent the dialog from opening.
  }

  public onSignatureDialogAfterOpen(args: any): void {
    console.log('signatureDialogAfterOpen:', args);
  }

  public onSignatureDialogBeforeClose(args: any): void {
    console.log('signatureDialogBeforeClose:', args);
    // args.cancel = true; // Prevent the dialog from closing.
  }

  public onSignatureDialogAfterClose(args: any): void {
    console.log('signatureDialogAfterClose:', args);
  }

  public onSignatureDialogCreateButtonClick(args: any): void {
    console.log('signatureDialogCreateButtonClick:', args);
    // args.cancel = true; // Prevent the create action.
  }

  public onSignatureDialogCancelButtonClick(args: any): void {
    console.log('signatureDialogCancelButtonClick:', args);
    // args.cancel = true; // Prevent the default cancel action.
  }

  public onSignatureDialogClearButtonClick(args: any): void {
    console.log('signatureDialogClearButtonClick:', args);
    // args.cancel = true; // Prevent the clear action.
  }

  public onSignatureDialogTabChange(args: any): void {
    console.log('signatureDialogTabChange:', args);
    console.log('Previous tab:', args.previousTab);
    console.log('Current tab:', args.currentTab);
    // args.cancel = true; // Prevent the tab change.
  }
}
{% endhighlight %}
{% endtabs %}

## Event arguments

The arguments differ by event. The following payload comes from a `signatureDialogBeforeOpen` event. Field IDs and element references change with each document and session.

```ts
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
| `cancel` | `false` | Set to `true` on a cancellable event to stop its action. |
| `dialogType` | `SignatureField` | Type of dialog that is open. |
| `element` | `div#pdfViewer_signature_window` | The dialog HTML element. |
| `fieldId` | `VE4id` | ID of the related field. |
| `fieldName` | `Signature1` | Name of the related field. |
| `name` | `signatureDialogBeforeOpen` | Name of the event that was raised. |
| `pageNumber` | `1` | Page that contains the related field. |

The `signatureDialogTabChange` event also provides `previousTab` and `currentTab`. Log the `args` object of each event to see its exact payload.

## Cancel an action

Set `args.cancel = true` in an event handler to stop the action that the event describes. For example, this handler stops the dialog from opening:

```ts
public onSignatureDialogBeforeOpen(args: any): void {
  args.cancel = true;
}
```

The flag applies only to the event where you set it. You can cancel opening, closing, the create, cancel, and clear button actions, and tab changes. Leave `cancel` unset for the default behavior.

[View the sample on GitHub](https://github.com/SyncfusionExamples/PDF-Viewer-Initial-Signatures-Fields-Fit-Mode-Dialog-Events)

## See also

- [Signature and initial fit modes](./signature-initial-fit-modes)
- [Form field events](./form-field-events)
- [Fill form fields](./form-filling)
- [Events in Angular PDF Viewer](../events)
