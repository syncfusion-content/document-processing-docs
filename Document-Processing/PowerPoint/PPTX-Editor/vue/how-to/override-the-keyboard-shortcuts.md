---
layout: post
title: Override Keyboard Shortcuts in Vue PPTX Editor | Syncfusion
description: Override default keyboard shortcuts in Syncfusion Vue PPTX Editor to customize user interactions and implement application-specific commands.
platform: document-processing
control: Override Keyboard Shortcuts
documentation: ug
---

# How to Override Keyboard Shortcuts in Vue PPTX Editor

[Vue PPTX Editor](https://www.syncfusion.com/pptx-editor-sdk/vue-pptx-editor) triggers the `keyDown` event every time a key is pressed and provides an instance of `PptxEditorKeyDownEventArgs`. You can use the `isHandled` property to override the keyboard shortcut behavior.

## Prevent the default keyboard shortcut

The following code shows how to prevent the `Ctrl + C` keyboard shortcut for copying selected content in the PPTX Editor.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/pptx-editor/vue/prevent-keyboard-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/pptx-editor/vue/prevent-keyboard-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/pptx-editor/vue/prevent-keyboard-cs2" %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/pptx-editor/vue/override-keyboard-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/pptx-editor/vue/override-keyboard-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/pptx-editor/vue/override-keyboard-cs2" %}
