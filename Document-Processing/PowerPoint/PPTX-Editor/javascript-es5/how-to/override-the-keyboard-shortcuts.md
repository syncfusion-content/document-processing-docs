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
{% include code-snippet/pptx-editor/javascript-es5/prevent-keyboard-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/pptx-editor/javascript-es5/prevent-keyboard-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/pptx-editor/javascript-es5/prevent-keyboard-cs2" %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/pptx-editor/javascript-es5/override-keyboard-cs2/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/pptx-editor/javascript-es5/override-keyboard-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/pptx-editor/javascript-es5/override-keyboard-cs2" %}
