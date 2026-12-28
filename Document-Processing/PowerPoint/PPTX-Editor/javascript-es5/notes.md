---
layout: post
title: Notes in JavaScript PPTX Editor | Syncfusion
description: Learn how to show, hide, and read speaker notes in the JavaScript PPTX Editor using built-in APIs for note pane management.
platform: document-processing
control: Notes
documentation: ug
---

# Notes in JavaScript PPTX Editor

The Notes pane displays the notes associated with the currently selected slide. It is built into the PPTX Editor and is available by default without requiring additional configuration.

Users can view slide-specific notes while navigating through the presentation, and the content automatically updates when a different slide is selected. The Notes pane can be opened from either the View tab or the Notes button in the status bar.

If the selected slide does not contain notes, the pane displays a message indicating that no notes are available for that slide.

![Notes](../images/Notes.png)

## Show or Hide Notes Pane

The PPTX Editor provides the `showNotes` and `hideNotes` methods to control the visibility of the Notes pane programmatically.

* `showNotes()` displays the Notes pane and shows the notes associated with the currently selected slide.
* `hideNotes()` hides the Notes pane from the editor interface.

These methods allow you to control the Notes pane based on your application's workflow without requiring user interaction.

The following example demonstrates how to show and hide the Notes pane:

{% tabs %}
{% highlight js tabtitle="index.js" %}

ej.pptxeditor.PptxEditor.Inject(
    ej.pptxeditor.Toolbar,
    ej.pptxeditor.ThumbnailView,
    ej.pptxeditor.Magnification,
    ej.pptxeditor.Navigation,
    ej.pptxeditor.Print,
    ej.pptxeditor.SlideShow
);

var editor = new ej.pptxeditor.PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
});
editor.appendTo('#pptxEditor');

document.getElementById('showNotes').addEventListener('click', function () {
    editor.showNotes();
});

document.getElementById('hideNotes').addEventListener('click', function () {
    editor.hideNotes();
});

{% endhighlight %}
{% highlight html tabtitle="index.html" %}

<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <title>Syncfusion JavaScript PPTX Editor</title>
    <!-- Add your style references here -->
</head>
<body>
    <!-- Element that renders the PPTX Editor -->
    <button id="showNotes">Show Notes</button>
    <button id="hideNotes">Hide Notes</button>
    <div id="pptxEditor"></div>
    <script src="./ej2.min.js"></script>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>

{% endhighlight %}
{% endtabs %}
