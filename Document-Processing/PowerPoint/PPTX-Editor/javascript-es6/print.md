---
layout: post
title: Print in TypeScript PPTX Editor | Syncfusion
description: Print feature in TypeScript PPTX Editor prints every slide of a loaded presentation through the browser print dialog using HTML, CSS, and SVG.
control: Print
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Print in TypeScript PPTX Editor

To print the loaded presentation, use the `print` method from the PPTX Editor instance. The method opens a print window that contains every slide, one slide per page, and invokes the browser print dialog.

Printing is available only when the `Print` module is injected and `enablePrint` is `true`. By default, `enablePrint` is `true`. If the module is not injected, or `enablePrint` is `false`, `print()` does nothing. `print()` also does nothing when no presentation is loaded.

N> The PPTX Editor prints slide content only. Speaker notes are not included in the print output.

## Print a loaded presentation

The following example injects the `Print` module, loads a presentation from `documentPath`, and prints it.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}

import { PptxEditor, Print } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(Print);

let pptxeditor: PptxEditor = new PptxEditor({
    enablePrint: true,
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
});
pptxeditor.appendTo('#pptx-editor');

document.getElementById('print').addEventListener('click', (): void => {
    let printWindow: Window = window.open('', 'print', 'height=452,width=1024,tabbar=no');
    if (printWindow) {
        pptxeditor.print(printWindow);
    }
});

{% endhighlight %}

{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
<html lang="en">

<head>
    <title>Print in TypeScript PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Print in TypeScript PPTX Editor" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/ej2-pptxeditor/styles/material3.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <button id="print">Print</button>
    <div id="pptx-editor"></div>
</body>

</html>

{% endhighlight %}
{% endtabs %}

You can also print from the File menu. When the `Print` module is injected and `enablePrint` is `true`, the File menu includes a **Print** item that calls `print()` for the loaded presentation. The item is disabled when print is not available.

## Disable print

Set `enablePrint` to `false` to hide the print workflow. The File menu **Print** item is disabled, and calling `print()` does nothing.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}

import { PptxEditor, Print } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(Print);

let pptxeditor: PptxEditor = new PptxEditor({
    enablePrint: false,
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
});
pptxeditor.appendTo('#pptx-editor');

document.getElementById('print').addEventListener('click', (): void => {
    let printWindow: Window = window.open('', 'print', 'height=452,width=1024,tabbar=no');
    if (printWindow) {
        pptxeditor.print(printWindow);
    }
});

{% endhighlight %}

{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
<html lang="en">

<head>
    <title>Print in TypeScript PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Print in TypeScript PPTX Editor" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/ej2-pptxeditor/styles/material3.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <button id="print">Print</button>
    <div id="pptx-editor"></div>
</body>

</html>

{% endhighlight %}
{% endtabs %}

## Print using a window object

You can print the presentation by passing a window instance. This is useful in hosts such as Electron, where a window instance is already available. Refer to the following example.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}

import { PptxEditor, Print } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(Print);

let pptxeditor: PptxEditor = new PptxEditor({
    enablePrint: true,
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
});
pptxeditor.appendTo('#pptx-editor');

document.getElementById('print').addEventListener('click', (): void => {
    let printWindow: Window = window.open('', 'print', 'height=452,width=1024,tabbar=no');
    if (printWindow) {
        pptxeditor.print(printWindow);
    }
});

{% endhighlight %}

{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
<html lang="en">

<head>
    <title>Print in TypeScript PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Print in TypeScript PPTX Editor" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/ej2-pptxeditor/styles/material3.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <button id="print">Print</button>
    <div id="pptx-editor"></div>
</body>

</html>

{% endhighlight %}
{% endtabs %}
