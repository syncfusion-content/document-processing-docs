---
layout: post
title: Override Keyboard Shortcuts in React PPTX Editor | Syncfusion
description: Override default keyboard shortcuts in Syncfusion React PPTX Editor to customize user interactions and implement application-specific commands.
platform: document-processing
control: Override Keyboard Shortcuts
documentation: ug
---

# How to Override Keyboard Shortcuts in React PPTX Editor

[React PPTX Editor](https://www.syncfusion.com/pptx-editor-sdk/react-pptx-editor) triggers the `keyDown` event every time a key is pressed and provides an instance of `PptxEditorKeyDownEventArgs`. You can use the `isHandled` property to override the keyboard shortcut behavior.

## Prevent the default keyboard shortcut

The following code shows how to prevent the `Ctrl + C` keyboard shortcut for copying selected content in the PPTX Editor.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/pptx-editor/react/prevent-keyboard-cs2/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/pptx-editor/react/prevent-keyboard-cs2/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/pptx-editor/react/prevent-keyboard-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/pptx-editor/react/prevent-keyboard-cs2" %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
{% include code-snippet/pptx-editor/react/override-keyboard-cs2/app/index.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
{% include code-snippet/pptx-editor/react/override-keyboard-cs2/app/index.tsx %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/pptx-editor/react/override-keyboard-cs2/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/pptx-editor/react/override-keyboard-cs2" %}
