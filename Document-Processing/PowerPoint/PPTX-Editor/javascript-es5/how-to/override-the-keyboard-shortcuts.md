---
layout: post
title: Override Keyboard Shortcuts in JavaScript PPTX Editor | Syncfusion
description: Override default keyboard shortcuts in Syncfusion JavaScript PPTX Editor to customize user interactions and implement application-specific commands.
platform: document-processing
control: Override Keyboard Shortcuts
documentation: ug
domainurl: ##DomainURL##
---

# How to Override Keyboard Shortcuts in JavaScript PPTX Editor

[JavaScript PPTX Editor](https://www.syncfusion.com/pptx-editor-sdk/javascript-pptx-editor) triggers the `keyDown` event every time a key is pressed and provides an instance of `PptxEditorKeyDownEventArgs`. You can use the `isHandled` property to override the keyboard shortcut behavior.

## Prevent the default keyboard shortcut

The following code shows how to prevent the `Ctrl + C` keyboard shortcut for copying selected content in the PPTX Editor.

{% tabs %}
{% highlight js tabtitle="index.js" %}
// Inject the required modules
ej.pptxeditor.PptxEditor.Inject(
    ej.pptxeditor.Toolbar,
    ej.pptxeditor.ThumbnailView,
    ej.pptxeditor.Magnification,
    ej.pptxeditor.Navigation,
    ej.pptxeditor.Print,
    ej.pptxeditor.SlideShow
);

// Initialize PPTX Editor component
var pptxEditor = new ej.pptxeditor.PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
});

// Render the PPTX Editor
pptxEditor.appendTo('#pptxEditor');

// Prevent keyboard shortcut inside keyDown event.
pptxEditor.keyDown = function (args) {
    var keyCode = args.event.which || args.event.keyCode;
    var isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);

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
    <title>EJ2 PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="JavaScript PPTX Editor" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-base/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-buttons/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-inputs/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-popups/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-lists/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-navigations/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-splitbuttons/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-dropdowns/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-pptxeditor/styles/tailwind3.css" rel="stylesheet" />
    <script src="./ej2.min.js"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-base/dist/global/ej2-base.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-data/dist/global/ej2-data.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-buttons/dist/global/ej2-buttons.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-popups/dist/global/ej2-popups.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-splitbuttons/dist/global/ej2-splitbuttons.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-inputs/dist/global/ej2-inputs.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-lists/dist/global/ej2-lists.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-navigations/dist/global/ej2-navigations.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-dropdowns/dist/global/ej2-dropdowns.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-charts/dist/global/ej2-charts.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-office-chart/dist/global/ej2-office-chart.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-pptxeditor/dist/global/ej2-pptxeditor.min.js" type="text/javascript"></script>
</head>

<body>
    <div id="container">
        <div id="pptxEditor"></div>
    </div>
    <script>
        document.getElementById('container').style.visibility = 'visible';
    </script>
    <script src="index.js" type="text/javascript"></script>
</body>

</html>
{% endhighlight %}
{% endtabs %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight js tabtitle="index.js" %}
// Inject the required modules
ej.pptxeditor.PptxEditor.Inject(
    ej.pptxeditor.Toolbar,
    ej.pptxeditor.ThumbnailView,
    ej.pptxeditor.Magnification,
    ej.pptxeditor.Navigation,
    ej.pptxeditor.Print,
    ej.pptxeditor.SlideShow
);

// Initialize PPTX Editor component
var pptxEditor = new ej.pptxeditor.PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx',
    enableSlideShow: true
});

// Render the PPTX Editor
pptxEditor.appendTo('#pptxEditor');

// Override keyboard shortcut inside keyDown event.
pptxEditor.keyDown = function (args) {
    var keyCode = args.event.which || args.event.keyCode;
    var isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
    var isEnterKey = keyCode === 13;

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
    <title>EJ2 PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="JavaScript PPTX Editor" />
    <meta name="author" content="Syncfusion" />
    <link href="index.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-base/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-buttons/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-inputs/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-popups/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-lists/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-navigations/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-splitbuttons/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-dropdowns/styles/tailwind3.css" rel="stylesheet" />
    <link href="https://cdn.syncfusion.com/ej2/33.1.44/ej2-pptxeditor/styles/tailwind3.css" rel="stylesheet" />
    <script src="./ej2.min.js"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-base/dist/global/ej2-base.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-data/dist/global/ej2-data.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-buttons/dist/global/ej2-buttons.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-popups/dist/global/ej2-popups.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-splitbuttons/dist/global/ej2-splitbuttons.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-inputs/dist/global/ej2-inputs.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-lists/dist/global/ej2-lists.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-navigations/dist/global/ej2-navigations.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-dropdowns/dist/global/ej2-dropdowns.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-charts/dist/global/ej2-charts.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-office-chart/dist/global/ej2-office-chart.min.js" type="text/javascript"></script>
    <script src="https://cdn.syncfusion.com/ej2/33.1.44/ej2-pptxeditor/dist/global/ej2-pptxeditor.min.js" type="text/javascript"></script>
</head>

<body>
    <div id="container">
        <div id="pptxEditor"></div>
    </div>
    <script>
        document.getElementById('container').style.visibility = 'visible';
    </script>
    <script src="index.js" type="text/javascript"></script>
</body>

</html>
{% endhighlight %}
{% endtabs %}
