---
layout: post
title: Form Fields Not Filling or Importing in Vue PDF Viewer | Syncfusion
description: Troubleshoot form fields that cannot be filled, imported or exported in the Vue PDF Viewer, including module, read-only and format problems.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Form Field Fill, Import and Export Problems in Vue PDF Viewer

This page lists the common reasons that form fields cannot be filled, or that form data cannot be imported or exported. Each section links to the full topic.

## Form fields cannot be filled

1. Add `FormFields` to the `provide` list. Add `FormDesigner` as well if users create or edit fields. See [Feature modules](../feature-module).
2. Check that `enableFormFields` is not `false`.
3. Check `readOnlySettings.formFields`. When it is `true`, users cannot fill or change any field. See [Read-only mode](../how-to/read-only-settings).
4. Check the field's own `isReadOnly` value. A read-only field accepts no input. See [Form field constraints](../forms/form-constrain).
5. Check that the field is visible and that another element on the page does not cover it. A parent element with `pointer-events: none` also blocks input.
6. Check that the PDF has interactive form fields. A form that was only printed or scanned as an image has no fields to fill.

## Required fields block an action

When `enableFormFieldsValidation` is `true`, the viewer checks fields marked `isRequired` before an action such as print or download. Fill the required fields, or turn validation off. See [Form validation](../forms/form-validation).

## Import form data fails

1. Add `FormFields` to the `provide` list. Without it, the viewer writes a module warning to the browser console and skips the call.
2. Import after the document loads, for example in the [`documentLoad`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#documentload) event.
3. Match the format to the data. [`importFormFields(data, format)`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#importformfields) accepts `FormFieldDataFormat.Fdf`, `Xfdf`, `Json` or `Xml`.
4. Check that the file path is reachable and that the server allows CORS.
5. Match field names. Data is applied to fields with the same name, so a renamed field stays empty.
6. Handle [`importFailed`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#importfailed) and read `args.errorDetails`.

{% tabs %}
{% highlight html tabtitle="Composition API (Standalone)" %}
<template>
  <div id="app">
    <ejs-pdfviewer id="viewer" ref="viewerRef" :documentPath="documentPath" :resourceUrl="resourceUrl" :importFailed="onImportFailed" :exportFailed="onExportFailed" style="height:640px">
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

const onImportFailed = (args) => {
  console.error('Import failed:', args.errorDetails);
};

const onExportFailed = (args) => {
  console.error('Export failed:', args.errorDetails);
};

</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (Standalone)" %}
<template>
  <div id="app">
    <ejs-pdfviewer id="viewer" ref="viewerRef" :documentPath="documentPath" :resourceUrl="resourceUrl" :importFailed="onImportFailed" :exportFailed="onExportFailed" style="height:640px">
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
    onImportFailed(args) {
      console.error('Import failed:', args.errorDetails);
    },
    onExportFailed(args) {
      console.error('Export failed:', args.errorDetails);
    }
  }
};
</script>
{% endhighlight %}
{% endtabs %}

## Export form data fails

1. Add `FormFields` to the `provide` list.
2. Export after the document loads.
3. Use [`exportFormFields`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#exportformfields) to download a file, or [`exportFormFieldsAsObject`](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer/index-default#exportformfieldsasobject) to get the data in code.
4. Check `exportStart`. Setting `args.cancel = true` stops the export.

## Entered values are missing from the downloaded PDF

See [Resolve a downloaded file that is missing changes](./downloaded-file-missing-changes).

## Text in a field looks wrong

For missing or garbled characters in field text, see [Resolve font and character rendering problems](./font-and-character-rendering-issues).

## See also

* [Form filling](../forms/form-filling)
* [Import form fields](../forms/import-export-form-fields/import-form-fields)
* [Export form fields](../forms/import-export-form-fields/export-form-fields)
* [Import and export events](../forms/import-export-form-fields/import-export-events)
* [Form field constraints](../forms/form-constrain)
