---
layout: post
title: Print in JavaScript PPTX Editor | Syncfusion
description: Print feature in JavaScript PPTX Editor prints every slide of a loaded presentation through the browser print dialog using HTML, CSS, and SVG.
control: Print
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Print in JavaScript PPTX Editor

To print the loaded presentation, use the `print` method from the PPTX Editor instance. The method opens a print window that contains every slide, one slide per page, and invokes the browser print dialog.

Printing is available only when the `Print` module is injected and `enablePrint` is `true`. By default, `enablePrint` is `true`. If the module is not injected, or `enablePrint` is `false`, `print()` does nothing. `print()` also does nothing when no presentation is loaded.

N> The PPTX Editor prints slide content only. Speaker notes are not included in the print output.

## Print a loaded presentation

The following example injects the `Print` module, loads a presentation from `documentPath`, and prints it.

{% tabs %}
{% highlight js tabtitle="index.js" %}

ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Print);

var pptxeditor = new ej.pptxeditor.PptxEditor({
    enablePrint: true,
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
});
pptxeditor.appendTo('#pptx-editor');

document.getElementById('print').addEventListener('click', function () {
    var printWindow = window.open('', 'print', 'height=452,width=1024,tabbar=no');
    if (printWindow) {
        pptxeditor.print(printWindow);
    }
});

{% endhighlight %}

{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
<html lang="en">
<head>
    <title>Print in JavaScript PPTX Editor</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Print in JavaScript PPTX Editor">
    <meta name="author" content="Syncfusion">
    <link href="https://cdn.syncfusion.com/ej2/ej2-pptxeditor/styles/material3.css" rel="stylesheet">
    <script src="./ej2.min.js"></script>
    <script src="https://cdn.syncfusion.com/ej2/dist/ej2.min.js" type="text/javascript"></script>
</head>
<body>
    <button id="print">Print</button>
    <div id="pptx-editor"></div>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>

{% endhighlight %}
{% endtabs %}

You can also print from the File menu. When the `Print` module is injected and `enablePrint` is `true`, the File menu includes a **Print** item that calls `print()` for the loaded presentation. The item is disabled when print is not available.

## Disable print

Set `enablePrint` to `false` to hide the print workflow. The File menu **Print** item is disabled, and calling `print()` does nothing.

{% tabs %}
{% highlight js tabtitle="index.js" %}

ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Print);

var pptxeditor = new ej.pptxeditor.PptxEditor({
    enablePrint: false,
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
});
pptxeditor.appendTo('#pptx-editor');

document.getElementById('print').addEventListener('click', function () {
    var printWindow = window.open('', 'print', 'height=452,width=1024,tabbar=no');
    if (printWindow) {
        pptxeditor.print(printWindow);
    }
});

{% endhighlight %}

{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
<html lang="en">
<head>
    <title>Print in JavaScript PPTX Editor</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Print in JavaScript PPTX Editor">
    <meta name="author" content="Syncfusion">
    <link href="https://cdn.syncfusion.com/ej2/ej2-pptxeditor/styles/material3.css" rel="stylesheet">
    <script src="./ej2.min.js"></script>
    <script src="https://cdn.syncfusion.com/ej2/dist/ej2.min.js" type="text/javascript"></script>
</head>
<body>
    <button id="print">Print</button>
    <div id="pptx-editor"></div>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>

{% endhighlight %}
{% endtabs %}

## Print using a window object

You can print the presentation by passing a window instance. This is useful in hosts such as Electron, where a window instance is already available. Refer to the following example.

{% tabs %}
{% highlight js tabtitle="index.js" %}

ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Print);

var pptxeditor = new ej.pptxeditor.PptxEditor({
    enablePrint: true,
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
});
pptxeditor.appendTo('#pptx-editor');

document.getElementById('print').addEventListener('click', function () {
    var printWindow = window.open('', 'print', 'height=452,width=1024,tabbar=no');
    if (printWindow) {
        pptxeditor.print(printWindow);
    }
});

{% endhighlight %}

{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
<html lang="en">
<head>
    <title>Print in JavaScript PPTX Editor</title>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Print in JavaScript PPTX Editor">
    <meta name="author" content="Syncfusion">
    <link href="https://cdn.syncfusion.com/ej2/ej2-pptxeditor/styles/material3.css" rel="stylesheet">
    <script src="./ej2.min.js"></script>
    <script src="https://cdn.syncfusion.com/ej2/dist/ej2.min.js" type="text/javascript"></script>
</head>
<body>
    <button id="print">Print</button>
    <div id="pptx-editor"></div>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>

{% endhighlight %}
{% endtabs %}
