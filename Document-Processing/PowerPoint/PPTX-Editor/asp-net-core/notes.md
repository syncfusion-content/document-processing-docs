---
layout: post
title: Notes in ASP.NET Core PPTX Editor | Syncfusion
description: Learn how to show, hide, and read speaker notes in the ASP.NET Core PPTX Editor using built-in APIs for note pane management.
platform: document-processing
control: Notes
documentation: ug
---

# Notes in ASP.NET Core PPTX Editor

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
{% highlight cshtml tabtitle="index.cshtml" %}

<button id="showNotes" onclick="showNotes()">Show Notes</button>
<button id="hideNotes" onclick="hideNotes()">Hide Notes</button>

<ejs-pptxeditor id="pptxeditor"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
</ejs-pptxeditor>

@section Scripts {
    <script>
        ej.pptxeditor.PptxEditor.Inject(
            ej.pptxeditor.Toolbar,
            ej.pptxeditor.ThumbnailView,
            ej.pptxeditor.Magnification,
            ej.pptxeditor.Navigation,
            ej.pptxeditor.Print,
            ej.pptxeditor.SlideShow
        );

        function showNotes() {
            var editor = document.getElementById('pptxeditor').ej2_instances[0];
            editor.showNotes();
        }

        function hideNotes() {
            var editor = document.getElementById('pptxeditor').ej2_instances[0];
            editor.hideNotes();
        }
    </script>
}

{% endhighlight %}
{% endtabs %}
