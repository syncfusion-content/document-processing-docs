---
layout: post
title: Downloaded File Missing Changes in Vue PDF Viewer | Syncfusion
description: Find out why a PDF downloaded from the Vue PDF Viewer lacks annotations, form values or page changes, and how to save the edited file.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve a Downloaded File That Is Missing Changes in Vue PDF Viewer

Use this page when the file that users download does not contain the annotations, form field values, signatures or page changes that they made in the viewer.

## Check what is excluded

1. Check `annotationSettings.skipDownload`. When it is `true`, annotations are left out of the downloaded PDF.
2. Check [`downloadStart`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#downloadstart). A handler that sets `args.cancel = true` stops the download. If your handler sends the file to your own service, the standard download does not run.
3. Check `enableDownload`. When it is `false`, [`download()`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#download) does nothing, and [`saveAsBlob()`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#saveasblob) returns `null`.
4. Check `readOnlySettings`. Edits that the viewer blocked never reach the file.

## Save the current state yourself

[`saveAsBlob()`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#saveasblob) returns the edited document as a `Blob`. Use it to upload the file to your own storage. The [`downloadEnd`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#downloadend) event also returns the downloaded document as a Base64 string in `args.downloadDocument`.

{% tabs %}
{% highlight html tabtitle="Composition API (Standalone)" %}
<template>
  <div id="app">
    <button v-on:click="uploadEditedPdf">Save to server</button>
    <ejs-pdfviewer id="viewer" ref="viewerRef" :documentPath="documentPath" :resourceUrl="resourceUrl" downloadFileName="edited.pdf" :downloadEnd="onDownloadEnd" style="height:640px">
    </ejs-pdfviewer>
  </div>
</template>

<script setup>
import { provide, ref } from 'vue';
import {
  PdfViewerComponent as EjsPdfviewer, Toolbar, Annotation, TextSelection, FormFields, FormDesigner
} from '@syncfusion/ej2-vue-pdfviewer';

const viewerRef = ref(null);
const documentPath = 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf';
const resourceUrl = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';

provide('PdfViewer', [Toolbar, Annotation, TextSelection, FormFields, FormDesigner]);

const uploadEditedPdf = () => {
  const viewer = viewerRef.value.ej2Instances;
  viewer.saveAsBlob().then((blob) => {
    const body = new FormData();
    body.append('file', blob, 'edited.pdf');
    fetch('/api/save-pdf', { method: 'POST', body });
  });
};

const onDownloadEnd = (args) => {
  console.log('Downloaded', args.fileName);
};

</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (Standalone)" %}
<template>
  <div id="app">
    <button v-on:click="uploadEditedPdf">Save to server</button>
    <ejs-pdfviewer id="viewer" ref="viewerRef" :documentPath="documentPath" :resourceUrl="resourceUrl" downloadFileName="edited.pdf" :downloadEnd="onDownloadEnd" style="height:640px">
    </ejs-pdfviewer>
  </div>
</template>

<script>
import {
  PdfViewerComponent, Toolbar, Annotation, TextSelection, FormFields, FormDesigner
} from '@syncfusion/ej2-vue-pdfviewer';

export default {
  name: 'App',
  components: {
    'ejs-pdfviewer': PdfViewerComponent
  },
  data() {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf',
      resourceUrl: 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib'
    };
  },
  provide: {
    PdfViewer: [Toolbar, Annotation, TextSelection, FormFields, FormDesigner]
  },
  methods: {
    uploadEditedPdf() {
      const viewer = this.$refs.viewerRef.ej2Instances;
      viewer.saveAsBlob().then((blob) => {
        const body = new FormData();
        body.append('file', blob, 'edited.pdf');
        fetch('/api/save-pdf', { method: 'POST', body });
      });
    },
    onDownloadEnd(args) {
      console.log('Downloaded', args.fileName);
    }
  }
};
</script>
{% endhighlight %}
{% endtabs %}

N> `/api/save-pdf` is a placeholder for your own endpoint.

## Check the document state

1. Download from the same viewer instance that holds the edits. If your app creates the viewer again, or you call `load()` again, the viewer starts again from the original file.
2. Do not call `unload()` or `destroy()` before you save.
3. Reloading the page discards the edits. Save before the page unloads. See [Resolve annotations that are not saved](./annotations-not-saved-or-misplaced).
4. To make form fields or annotations static in the saved file, flatten them. See [Flatten form fields](../forms/flatten-form-fields).

## The file name is wrong

Set `downloadFileName` to the name that you want. When it is empty, the viewer uses the name of the loaded document.

## See also

* [Download PDF](../download)
* [Save PDF files](../save-pdf-files)
* [Download start event](../how-to/download-start-event)
