---
layout: post
title: Restrict Editing in JavaScript PPTX Editor | Syncfusion
description: Learn how to open a presentation in read-only mode in the JavaScript PPTX Editor so that viewers can review slides without changing their content.
platform: document-processing
control: Restrict Editing
documentation: ug
domainurl: ##DomainURL##
---

# Restrict Editing in JavaScript PPTX Editor

The Restrict Editing feature lets you control how users can change a presentation in the JavaScript PPTX Editor. You can open a presentation as read-only so that viewers can review slides without changing their content.

## Read-only mode

Read-only mode prevents users from modifying presentation content. Users can view slides, including text, shapes, tables, and images, without making changes.

To enable read-only mode, set the `enableEditor` property to `false`. This allows users to view the presentation without modifying its content. You can still use the `enableCopy` and `enableTextSelection` properties to control copying content and selecting text.

The following code example demonstrates how to enable read-only mode using the `enableEditor` property.

{% tabs %}
{% highlight js tabtitle="index.js" %}

var editor = new ej.pptxeditor.PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx',
    enableEditor: false
});
editor.appendTo('#container');

{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<div id="container"></div>
<script src="./ej2.min.js"></script>
<script src="index.js" type="text/javascript"></script>
{% endhighlight %}
{% endtabs %}
