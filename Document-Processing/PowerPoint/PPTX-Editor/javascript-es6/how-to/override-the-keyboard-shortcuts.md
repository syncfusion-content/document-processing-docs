---
layout: post
title: Override Keyboard Shortcuts in TypeScript PPTX Editor | Syncfusion
description: Override default keyboard shortcuts in Syncfusion TypeScript PPTX Editor to customize user interactions and implement application-specific commands.
platform: document-processing
control: Override Keyboard Shortcuts
documentation: ug
domainurl: ##DomainURL##
---

# How to Override Keyboard Shortcuts in TypeScript PPTX Editor

[TypeScript PPTX Editor](https://www.syncfusion.com/pptx-editor-sdk/javascript-pptx-editor) triggers the `keyDown` event every time a key is pressed and provides an instance of `PptxEditorKeyDownEventArgs`. You can use the `isHandled` property to override the keyboard shortcut behavior.

## Prevent the default keyboard shortcut

The following code shows how to prevent the `Ctrl + C` keyboard shortcut for copying selected content in the PPTX Editor.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
import { PptxEditor, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, PptxEditorKeyDownEventArgs } from '@syncfusion/ej2-pptxeditor';

// Inject required modules.
PptxEditor.Inject(Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow);

// Initialize PPTX Editor.
let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
});

pptxEditor.appendTo('#pptxEditor');

// Prevent keyboard shortcut inside keyDown event.
pptxEditor.keyDown = function (args: PptxEditorKeyDownEventArgs): void {
    let keyCode: number = args.event.which || args.event.keyCode;
    let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);

    // 67 is the character code for 'C'
    if (isCtrlKey && keyCode === 67) {
        // Prevent built-in editor copy action
        args.isHandled = true;
        args.event.preventDefault();
    }
};
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Syncfusion TypeScript PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="TypeScript PPTX Editor" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/material.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <div id='loader'>Loading....</div>
    <div id='container'>
        <div id='pptxEditor'></div>
    </div>
</body>

</html>
{% endhighlight %}
{% endtabs %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
import { PptxEditor, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, PptxEditorKeyDownEventArgs } from '@syncfusion/ej2-pptxeditor';

// Inject required modules.
PptxEditor.Inject(Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow);

// Initialize PPTX Editor.
let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx',
    enableSlideShow: true
});

pptxEditor.appendTo('#pptxEditor');

// Override keyboard shortcut inside keyDown event.
pptxEditor.keyDown = function (args: PptxEditorKeyDownEventArgs): void {
    let keyCode: number = args.event.which || args.event.keyCode;

    let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);

    // 13 is the character code for 'Enter'
    let isEnterKey: boolean = keyCode === 13;

    // 116 is the character code for 'F5'
    if (!isCtrlKey && keyCode === 116) {
        // Override default F5 action and start the slide show from the current slide
        args.isHandled = true;
        args.event.preventDefault();
        pptxEditor.startSlideShowFromCurrent();
    } else if (isCtrlKey && isEnterKey) {
        // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
        args.isHandled = true;
        pptxEditor.startSlideShowFromBeginning();
    }
};
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Syncfusion TypeScript PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="TypeScript PPTX Editor" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/material.css" rel="stylesheet" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <div id='loader'>Loading....</div>
    <div id='container'>
        <div id='pptxEditor'></div>
    </div>
</body>

</html>
{% endhighlight %}
{% endtabs %}
