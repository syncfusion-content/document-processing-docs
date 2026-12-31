---
layout: post
title: Signature Not Added or Looks Wrong in Vue PDF Viewer | Syncfusion
description: Troubleshoot handwritten signatures and initials that cannot be added, look stretched, or change after saving in the Vue PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Signature Problems in Vue PDF Viewer

Use this page when users cannot add a handwritten signature or initial, or when a signature looks different after it is placed or saved.

## A signature cannot be added

1. Add `Toolbar`, `Annotation` and `FormFields` to the `provide` list. The signature tool lives in the toolbar, and signature fields need `FormFields`. See [Feature modules](../feature-module).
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
{% highlight html tabtitle="Composition API (Standalone)" %}
<template>
  <div id="app">
    <ejs-pdfviewer id="viewer" ref="viewerRef" :documentPath="documentPath" :resourceUrl="resourceUrl" signatureFitMode="Default" :handWrittenSignatureSettings="handWrittenSignatureSettings" style="height:640px">
    </ejs-pdfviewer>
  </div>
</template>

<script setup>
import { provide, ref } from 'vue';
import {
  PdfViewerComponent as EjsPdfviewer, Toolbar, Annotation, TextSelection, FormFields, FormDesigner, DisplayMode
} from '@syncfusion/ej2-vue-pdfviewer';

const viewerRef = ref(null);
const documentPath = 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf';
const resourceUrl = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';
const handWrittenSignatureSettings = { width: 150, height: 100, thickness: 2, opacity: 1, signatureDialogSettings: { displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload } };

provide('PdfViewer', [Toolbar, Annotation, TextSelection, FormFields, FormDesigner]);

</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (Standalone)" %}
<template>
  <div id="app">
    <ejs-pdfviewer id="viewer" ref="viewerRef" :documentPath="documentPath" :resourceUrl="resourceUrl" signatureFitMode="Default" :handWrittenSignatureSettings="handWrittenSignatureSettings" style="height:640px">
    </ejs-pdfviewer>
  </div>
</template>

<script>
import {
  PdfViewerComponent, Toolbar, Annotation, TextSelection, FormFields, FormDesigner, DisplayMode
} from '@syncfusion/ej2-vue-pdfviewer';

export default {
  name: 'App',
  components: {
    'ejs-pdfviewer': PdfViewerComponent
  },
  data() {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf',
      resourceUrl: 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib',
      handWrittenSignatureSettings: { width: 150, height: 100, thickness: 2, opacity: 1, signatureDialogSettings: { displayMode: DisplayMode.Draw | DisplayMode.Text | DisplayMode.Upload } }
    };
  },
  provide: {
    PdfViewer: [Toolbar, Annotation, TextSelection, FormFields, FormDesigner]
  },
  methods: {

  }
};
</script>
{% endhighlight %}
{% endtabs %}

## A signature looks wrong after saving

1. Download the file and open it in another PDF reader to see whether the signature is in the file. A signature that you see only in the viewer was not saved. See [Resolve a downloaded file that is missing changes](./downloaded-file-missing-changes).
2. Check `annotationSettings.skipDownload`. When it is `true`, annotations are left out of the downloaded file.
3. Flatten the document if you need a signature that cannot be edited later. See [Flatten form fields](../forms/flatten-form-fields).

## See also

* [Signature annotation](../annotation/signature-annotation)
* [Signature dialog events](../forms/signature-dialog-events)
