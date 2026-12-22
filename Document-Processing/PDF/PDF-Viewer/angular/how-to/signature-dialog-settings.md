---
layout: post
title: Configure Signature and Initial Dialog Settings in Angular PDF | Syncfusion
description: Configure dialog tabs and save signature checkbox behavior for signature fields, initial fields, and handwritten signatures in Angular PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# How to Configure Signature and Initial Dialog Settings in Angular PDF Viewer

You can customize the signature and initial dialogs for signature fields, initial fields, and handwritten signatures in the Syncfusion<sup style="font-size:70%">&reg;</sup> Angular PDF Viewer. Use [signatureDialogSettings](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#signaturedialogsettings) and [initialDialogSettings](https://ej2.syncfusion.com/angular/documentation/api/pdfviewer/index-default#initialdialogsettings) to control the visible tabs and the Save Signature checkbox behavior.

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

## Configure dialog settings in Angular

**Step 1:** Follow the [Getting Started](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/angular/getting-started) guide to set up an Angular PDF Viewer application.

**Step 2:** Configure `signatureFieldSettings`, `initialFieldSettings`, and `handWrittenSignatureSettings` with your dialog settings.

{% tabs %}
{% highlight ts tabtitle="Standalone" %}

import { Component } from '@angular/core';
import {
  PdfViewerModule,
  ToolbarService,
  MagnificationService,
  NavigationService,
  LinkAnnotationService,
  BookmarkViewService,
  ThumbnailViewService,
  PrintService,
  TextSelectionService,
  TextSearchService,
  AnnotationService,
  FormFieldsService,
  FormDesignerService,
  PageOrganizerService,
  DisplayMode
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
        [signatureFieldSettings]="signatureFieldSettings"
        [initialFieldSettings]="initialFieldSettings"
        [handWrittenSignatureSettings]="handWrittenSignatureSettings"
        style="height: 100vh; display: block;">
      </ejs-pdfviewer>
    </div>
  `,
  providers: [
    ToolbarService,
    MagnificationService,
    NavigationService,
    LinkAnnotationService,
    BookmarkViewService,
    ThumbnailViewService,
    PrintService,
    TextSelectionService,
    TextSearchService,
    AnnotationService,
    FormFieldsService,
    FormDesignerService,
    PageOrganizerService
  ]
})
export class AppComponent {
  public documentPath = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
  public resourceUrl = 'https://cdn.syncfusion.com/ej2/34.1.29/dist/ej2-pdfviewer-lib';

  private dialogSettings = {
    displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload,
    hideSaveSignature: false,
    saveSignature: true,
    enableSaveSignature: false
  };

  public signatureFieldSettings = {
    signatureDialogSettings: { ...this.dialogSettings }
  };

  public initialFieldSettings = {
    initialDialogSettings: { ...this.dialogSettings }
  };

  public handWrittenSignatureSettings = {
    signatureDialogSettings: { ...this.dialogSettings },
    initialDialogSettings: { ...this.dialogSettings }
  };
}

{% endhighlight %}
{% endtabs %}

## See also

- [Signature Dialog events](/document-processing/pdf/pdf-viewer/angular/forms/signature-dialog-events)
- [Signature and initial fit modes](/document-processing/pdf/pdf-viewer/angular/forms/signature-initial-fit-modes)
- [Forms overview](/document-processing/pdf/pdf-viewer/angular/forms/overview)
- [Handwritten Signature](/document-processing/pdf/pdf-viewer/angular/annotation/signature-annotation)
