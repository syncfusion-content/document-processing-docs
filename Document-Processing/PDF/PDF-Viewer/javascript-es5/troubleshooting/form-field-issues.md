---
layout: post
title: Form Field Import Issues in JavaScript ES5 PDF Viewer | Syncfusion
description: Troubleshoot form fields that cannot be filled, imported or exported in the JavaScript ES5 PDF Viewer, including module, read-only and format problems.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Form Field Fill, Import and Export Problems in JavaScript ES5 PDF Viewer

This page lists the common reasons that form fields cannot be filled, or that form data cannot be imported or exported. Each section links to the full topic.

## Form fields cannot be filled

1. Pass `FormFields` to `ej.pdfviewer.PdfViewer.Inject` before you create the viewer. Add `FormDesigner` as well if users create or edit fields. See [Feature modules](../feature-module).
2. Check that `enableFormFields` is not `false`.
3. Check `readOnlySettings.formFields`. When it is `true`, users cannot fill or change any field. See [Read-only mode](../how-to/read-only-settings).
4. Check the field's own `isReadOnly` value. A read-only field accepts no input. See [Form field constraints](../forms/form-constrain).
5. Check that the field is visible and that another element on the page does not cover it. A parent element with `pointer-events: none` also blocks input.
6. Check that the PDF has interactive form fields. A form that was only printed or scanned as an image has no fields to fill.

## Required fields block an action

When `enableFormFieldsValidation` is `true`, the viewer checks fields marked `isRequired` before an action such as print or download. Fill the required fields, or turn validation off. See [Form validation](../forms/form-validation).

## Import form data fails

1. Pass `FormFields` to `ej.pdfviewer.PdfViewer.Inject` before you create the viewer. Without it, the viewer writes a module warning to the browser console and skips the call.
2. Import after the document loads, for example in the [`documentLoad`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#documentload) event.
3. Match the format to the data. [`importFormFields(data, format)`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#importformfields) accepts `FormFieldDataFormat.Fdf`, `Xfdf`, `Json` or `Xml`.
4. Check that the file path is reachable and that the server allows CORS.
5. Match field names. Data is applied to fields with the same name, so a renamed field stays empty.
6. Handle [`importFailed`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#importfailed) and read `args.errorDetails`.

```html
<link href="https://cdn.syncfusion.com/ej2/36.1.28/material.css" rel="stylesheet" />
<script src="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2.min.js"></script>
<div id="PdfViewer" style="height:640px"></div>
```

{% tabs %}
{% highlight js tabtitle="Standalone" %}
ej.pdfviewer.PdfViewer.Inject(
  ej.pdfviewer.Toolbar,
  ej.pdfviewer.Annotation,
  ej.pdfviewer.TextSelection,
  ej.pdfviewer.FormFields,
  ej.pdfviewer.FormDesigner
);

function onImportFailed(args) {
  console.error('Import failed:', args.errorDetails);
}

function onExportFailed(args) {
  console.error('Export failed:', args.errorDetails);
}

var viewer = new ej.pdfviewer.PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib',
  importFailed: onImportFailed,
  exportFailed: onExportFailed
});
viewer.appendTo('#PdfViewer');
{% endhighlight %}
{% endtabs %}

## Export form data fails

1. Pass `FormFields` to `ej.pdfviewer.PdfViewer.Inject` before you create the viewer.
2. Export after the document loads.
3. Use [`exportFormFields`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportformfields) to download a file, or [`exportFormFieldsAsObject`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#exportformfieldsasobject) to get the data in code.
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
