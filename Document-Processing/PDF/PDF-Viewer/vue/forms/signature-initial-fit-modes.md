---
layout: post
title: Signature and Initial Fit Modes in Vue PDF Viewer | Syncfusion
description: Learn how to set the signatureFitMode and initialFitMode properties in the Vue PDF Viewer to control how signatures and initials fit inside their form fields.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Signature and Initial Fit Modes in Vue PDF Viewer

When a user signs or adds initials in a form field, the Vue PDF Viewer must fit the drawn, typed, or uploaded image into the field bounds. The [signatureFitMode](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#signaturefitmode) and [initialFitMode](https://ej2.syncfusion.com/vue/documentation/api/pdfviewer#initialfitmode) properties control how that image is sized.

## Fit mode properties

| Property | Applies to | Supported values |
|---|---|---|
| `signatureFitMode` | Signature fields | `Default`, `Stretch` |
| `initialFitMode` | Initial fields | `Default`, `Stretch` |

- `Default` keeps the proportions of the signature or initial image and fits it inside the field.
- `Stretch` stretches the image to fill the full width and height of the field.

Each property works on its own. For example, you can keep signatures at `Default` and stretch initials.

## Set the fit modes

Bind both properties on the `ejs-pdfviewer` component.

{% tabs %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <div>
    <ejs-pdfviewer id="pdfViewer" ref="pdfviewer"
      :documentPath="documentPath"
      :resourceUrl="resourceUrl"
      :signatureFitMode="signatureFitMode"
      :initialFitMode="initialFitMode"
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
      signatureFitMode: 'Default',
      initialFitMode: 'Stretch',
    };
  },
};
</script>
{% endhighlight %}
{% endtabs %}

## See also

- [Signature dialog events](./signature-dialog-events)
- [Fill form fields](./form-filling)
- [Form Designer and Toolbar](./form-designer)
- [Form field events](./form-field-events)
