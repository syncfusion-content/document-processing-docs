---
layout: post
title: Blank or Blurry Print Output in JavaScript ES5 PDF Viewer | Syncfusion
description: Fix blank, cut-off or blurry printouts in the JavaScript ES5 PDF Viewer by checking the Print module, print mode, scale factor and annotation settings.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# Resolve Blank, Clipped or Blurry Print Output in JavaScript ES5 PDF Viewer

Use this page when the print preview is empty, the page is cut off, or the printed text and images look soft.

## The print button is missing or does nothing

1. Pass `Print` to `ej.pdfviewer.PdfViewer.Inject` before you create the viewer and check that `enablePrint` is not `false`. See [Print overview](../print/overview).
2. Check the [`printStart`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#printstart) event. When your handler sets `args.cancel = true`, the viewer does not print.
3. Check that the toolbar includes `PrintOption` in `toolbarSettings.toolbarItems`.

## The print preview is blank

1. Print after the document has loaded. Wait for the [`documentLoad`](https://ej2.syncfusion.com/javascript/documentation/api/pdfviewer/index-default#documentload) event before you call `print.print()`.
2. If you use `printMode="NewWindow"`, check for a blocked pop-up. The browser can block the new window, and then nothing prints. Allow pop-ups for your site, or use `printMode="Default"`. See [Print modes](../print/print-modes).
3. Check whether the content that you expect to see is excluded. `annotationSettings.skipPrint` and the per-annotation `isPrint` value leave annotations out of the printout, and a form field with `isPrint: false` is left out too.
4. Open the browser console and look for errors, such as a blocked request or a Content Security Policy violation. See [Resolve production deployment issues](./production-deployment-issues).

## The printed page is clipped

1. In the browser print dialog, set **Margins** to **Default** or **None**, and set **Scale** to **Default** or **Fit to page**. Check that the paper size matches the document.
2. Check `enablePrintRotation`. Its default is `true`, which rotates landscape pages to fit the paper. Set it to `false` to keep the page as it is. See [Enable print rotation](../print/enable-print-rotation).
3. Check the CSS of your page. A `@media print` rule that hides or resizes the viewer container affects the printout.

## The printout is blurry

The viewer prints page images. A higher `printScaleFactor` gives sharper images. The value ranges from `0.5` to `5`, and the default is `1`. A value outside the range is replaced by `1`.

A higher value uses more memory and takes longer to print, so raise it in small steps, for example `1.5` or `2`.

```html
<link href="https://cdn.syncfusion.com/ej2/36.1.28/material.css" rel="stylesheet" />
<script src="https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2.min.js"></script>
<div id="PdfViewer" style="height:640px"></div>
```

{% tabs %}
{% highlight js tabtitle="Standalone" %}
ej.pdfviewer.PdfViewer.Inject(
  ej.pdfviewer.Toolbar,
  ej.pdfviewer.Magnification,
  ej.pdfviewer.Navigation,
  ej.pdfviewer.TextSelection,
  ej.pdfviewer.Print
);

function onPrintStart(args) {
  console.log('Printing', args.fileName);
}

function onPrintEnd(args) {
  console.log('Print finished', args.fileName);
}

var viewer = new ej.pdfviewer.PdfViewer({
  documentPath: 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf',
  resourceUrl: 'https://cdn.syncfusion.com/ej2/36.1.28/dist/ej2-pdfviewer-lib',
  printMode: 'Default',
  printScaleFactor: 2,
  enablePrintRotation: true,
  printStart: onPrintStart,
  printEnd: onPrintEnd
});
viewer.appendTo('#PdfViewer');
{% endhighlight %}
{% endtabs %}

## See also

* [Print overview](../print/overview)
* [Print quality](../print/print-quality)
* [Print modes](../print/print-modes)
* [Print events](../print/events)
