---
layout: post
title: Override Keyboard Shortcuts in ASP.NET Core PPTX Editor | Syncfusion
description: Override default keyboard shortcuts in Syncfusion ASP.NET Core PPTX Editor to customize user interactions and implement application-specific commands.
platform: document-processing
control: Override Keyboard Shortcuts
documentation: ug
---

# How to Override Keyboard Shortcuts in ASP.NET Core PPTX Editor

The ASP.NET Core PPTX Editor triggers the `keyDown` event every time a key is pressed and provides an instance of `PptxEditorKeyDownEventArgs`. You can use the `isHandled` property to override the keyboard shortcut behavior.

## Prevent the default keyboard shortcut

The following code shows how to prevent the `Ctrl + C` keyboard shortcut for copying selected content in the PPTX Editor.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
<ejs-pptxeditor id="pptxeditor" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx"></ejs-pptxeditor>

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar, ej.pptxeditor.ThumbnailView, ej.pptxeditor.Magnification, ej.pptxeditor.Navigation, ej.pptxeditor.Print, ej.pptxeditor.SlideShow);

    document.addEventListener("DOMContentLoaded", function () {
        var pptxEditor = document.getElementById("pptxeditor").ej2_instances[0];
        pptxEditor.keyDown = function (args) {
            var keyCode = args.event.which || args.event.keyCode;
            var isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
            // 67 is the character code for C
            if (isCtrlKey && keyCode === 67) {
                // To prevent the copy operation, set isHandled to true
                args.isHandled = true;
                args.event.preventDefault();
            }
        };
    });
</script>
{% endhighlight %}
{% endtabs %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
<ejs-pptxeditor id="pptxeditor" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx"></ejs-pptxeditor>

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar, ej.pptxeditor.ThumbnailView, ej.pptxeditor.Magnification, ej.pptxeditor.Navigation, ej.pptxeditor.Print, ej.pptxeditor.SlideShow);

    document.addEventListener("DOMContentLoaded", function () {
        var pptxEditor = document.getElementById("pptxeditor").ej2_instances[0];
        pptxEditor.keyDown = function (args) {
            var keyCode = args.event.which || args.event.keyCode;
            var isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
            var isEnterKey = keyCode === 13;
            // 116 is the key code for F5
            if (!isCtrlKey && keyCode === 116) {
                // Override the default F5 action and start the slide show from the current slide
                args.isHandled = true;
                args.event.preventDefault();
                pptxEditor.startSlideShowFromCurrent();
            } else if (isCtrlKey && isEnterKey) {
                // Define Ctrl + Enter to start the slide show from the beginning
                args.isHandled = true;
                pptxEditor.startSlideShowFromBeginning();
            }
        };
    });
</script>
{% endhighlight %}
{% endtabs %}
