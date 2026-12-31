---
layout: post
title: Handwritten Signature Issues in ASP.NET Core PDF Viewer | Syncfusion
description: Troubleshoot handwritten signatures and initials that cannot be added, look stretched, or change after saving in the ASP.NET Core PDF Viewer.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Signature Problems in ASP.NET Core PDF Viewer

Use this page when users cannot add a handwritten signature or initial, or when a signature looks different after it is placed or saved.

## A signature cannot be added

1. Check that `enableToolbar`, `enableAnnotation` and `enableFormFields` are not `false`. The signature tool lives in the toolbar, and signature fields need form fields. See [Feature modules](../feature-module).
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
{% highlight cshtml tabtitle="Standalone" %}
<div style="width:100%;height:640px">
    <ejs-pdfviewer id="container"
                   style="height:100%"
                   resourceUrl="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib"
                   documentPath="https://cdn.syncfusion.com/content/pdf/form-filling-document.pdf">
        </ejs-pdfviewer>
</div>

<script>
    window.onload = function () {
        var viewer = document.getElementById('container').ej2_instances[0];
        viewer.signatureFitMode = 'Default';
        viewer.handWrittenSignatureSettings = { width: 150, height: 100, thickness: 2, opacity: 1, signatureDialogSettings: { displayMode: ej.pdfviewer.DisplayMode.Draw | ej.pdfviewer.DisplayMode.Text | ej.pdfviewer.DisplayMode.Upload } };
    };
</script>
{% endhighlight %}
{% endtabs %}

## A signature looks wrong after saving

1. Download the file and open it in another PDF reader to see whether the signature is in the file. A signature that you see only in the viewer was not saved. See [Resolve a downloaded file that is missing changes](./downloaded-file-missing-changes).
2. Check `annotationSettings.skipDownload`. When it is `true`, annotations are left out of the downloaded file.
3. Flatten the document if you need a signature that cannot be edited later. See [Flatten form fields](../forms/flatten-form-fields) and [Flatten annotations](../annotation/flatten-annotation).

## See also

* [Signature annotation](../annotation/signature-annotation)
* [Signature dialog events](../forms/signature-dialog-events)
