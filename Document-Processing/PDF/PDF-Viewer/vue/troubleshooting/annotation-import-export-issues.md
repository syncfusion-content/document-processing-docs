---
layout: post
title: Annotation Import or Export Fails in Vue PDF Viewer | Syncfusion
description: Troubleshoot annotation import and export failures in the Vue PDF Viewer, including format mismatches, timing, events and bounds.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Annotation Import and Export Failures in Vue PDF Viewer

Use this page when [`importAnnotation`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#importannotation) or [`exportAnnotation`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#exportannotation) does nothing, reports an error, or produces a file that looks wrong.

## Find the error first

The viewer raises events for each stage. Handle the failure events to see the reason.

{% tabs %}
{% highlight html tabtitle="Composition API (Standalone)" %}
<template>
  <div id="app">
    <ejs-pdfviewer id="viewer" ref="viewerRef" :documentPath="documentPath" :resourceUrl="resourceUrl" :importStart="onImportStart" :importSuccess="onImportSuccess" :importFailed="onImportFailed" :exportSuccess="onExportSuccess" :exportFailed="onExportFailed" style="height:640px">
    </ejs-pdfviewer>
  </div>
</template>

<script setup>
import { provide, ref } from 'vue';
import {
  PdfViewerComponent as EjsPdfviewer, Toolbar, Annotation, TextSelection
} from '@syncfusion/ej2-vue-pdfviewer';

const viewerRef = ref(null);
const documentPath = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
const resourceUrl = 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib';

provide('PdfViewer', [Toolbar, Annotation, TextSelection]);

const onImportStart = (args) => {
  console.log('Import started', args.importData);
};

const onImportSuccess = () => {
  console.log('Import finished');
};

const onImportFailed = (args) => {
  console.error('Import failed:', args.errorDetails);
};

const onExportSuccess = () => {
  console.log('Export finished');
};

const onExportFailed = (args) => {
  console.error('Export failed:', args.errorDetails);
};

</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (Standalone)" %}
<template>
  <div id="app">
    <ejs-pdfviewer id="viewer" ref="viewerRef" :documentPath="documentPath" :resourceUrl="resourceUrl" :importStart="onImportStart" :importSuccess="onImportSuccess" :importFailed="onImportFailed" :exportSuccess="onExportSuccess" :exportFailed="onExportFailed" style="height:640px">
    </ejs-pdfviewer>
  </div>
</template>

<script>
import {
  PdfViewerComponent, Toolbar, Annotation, TextSelection
} from '@syncfusion/ej2-vue-pdfviewer';

export default {
  name: 'App',
  components: {
    'ejs-pdfviewer': PdfViewerComponent
  },
  data() {
    return {
      documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
      resourceUrl: 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib'
    };
  },
  provide: {
    PdfViewer: [Toolbar, Annotation, TextSelection]
  },
  methods: {
    onImportStart(args) {
      console.log('Import started', args.importData);
    },
    onImportSuccess() {
      console.log('Import finished');
    },
    onImportFailed(args) {
      console.error('Import failed:', args.errorDetails);
    },
    onExportSuccess() {
      console.log('Export finished');
    },
    onExportFailed(args) {
      console.error('Export failed:', args.errorDetails);
    }
  }
};
</script>
{% endhighlight %}
{% endtabs %}

## Import does nothing or fails

1. Confirm `Annotation` is in the `provide` list. Without it the viewer writes a module warning to the browser console and skips the call.
2. Call the import after the document loads, for example inside the [`documentLoad`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#documentload) event.
3. Pass the format when the data is a string. Use `AnnotationDataFormat.Json` or `AnnotationDataFormat.Xfdf` as the second argument.
4. Import only data that matches its format. XFDF data must be XFDF content, and JSON data must be JSON that the viewer exported.
5. When you import an object, use an object from [`exportAnnotationsAsObject()`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#exportannotationsasobject). The viewer cannot re-import objects built by hand. See [Import annotations](../how-to/import-annotations).
6. Check the file path or the Base64 string. A path that returns a 404, or a file that the browser blocks with CORS, produces an `importFailed` event.

## Export produces nothing or the wrong data

1. Confirm `Annotation` is in the `provide` list.
2. Export after the user or your code has added at least one annotation.
3. Choose the format you need. `exportAnnotation(AnnotationDataFormat.Xfdf)` exports XFDF. Any other value, including no value, exports JSON.
4. Check [`exportStart`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#exportstart). Setting `args.cancel = true` stops the export.
5. To change the file name, set `exportAnnotationFileName`.

## Imported annotations are in the wrong place

Bounds from another tool or from the PDF Library use different units. See [Convert PDF Library bounds to PDF Viewer bounds](../how-to/convert-pdf-library-bounds-to-pdf-viewer-bounds).

## See also

* [Import annotations](../how-to/import-annotations)
* [Import and export annotations how-to](../how-to/import-export-annotation)
