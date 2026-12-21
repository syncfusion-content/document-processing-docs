---
layout: post
title: Slides in ASP.NET MVC PPTX Editor | Syncfusion
description: Learn how to add slides, choose a layout, and turn slide reordering on or off in the ASP.NET MVC PPTX Editor.
control: Slides
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Slides in ASP.NET MVC PPTX Editor

The ASP.NET MVC PPTX Editor allows users to add slides using nine predefined layouts, including title, content, comparison, and blank layouts. This section explains how to insert slides through the Insert tab and explore the available layouts.

N> Inject the `Editor` module to insert a new slide and reorder slides.

## Insert a New Slide

A new slide is inserted after the currently selected slide and automatically becomes the active slide, allowing users to start editing immediately.

You can add a slide using either of the following options:

* **New Slide** - Click **New Slide** in the **Slides** group on the **Home** or **Insert** tab to add a slide with the default **Title Slide** layout.
* **Choose a Layout** - Click the dropdown arrow next to **New Slide** and select a layout from the gallery to insert a slide with the selected layout.

![Insert Slide](../images/InsertSlide.png)

## Slide Layouts

The layout gallery lists nine layouts in the order PowerPoint shows them. Each layout has a preview icon and a name.

| Layout | Identifier | Description |
|---|---|---|
| Title Slide | `title` | An opening slide with a title and a subtitle. This is the default layout. |
| Title and Content | `obj` | A title with one content area for a bulleted list, text, or other content. |
| Section Header | `secHead` | A title and a text area that introduce a new section of the presentation. |
| Two Content | `twoObj` | A title with two content areas placed side by side. |
| Comparison | `twoTxTwoObj` | A title, two headings, and two content areas for comparing two items. |
| Title Only | `titleOnly` | A title with the rest of the slide free for shapes, tables, or images. |
| Blank | `blank` | An empty slide with no placeholders. |
| Content with Caption | `objTx` | A short caption beside a larger content area. |
| Picture with Caption | `picTx` | A picture area with a caption beside it. |

## Insert a Slide Using the newSlide Method

Use the `newSlide` method to add a slide after the currently selected slide. Specify a layout identifier from the table above to select a layout. If no argument is provided, the editor adds a slide using the default **Title Slide** layout.

The following example adds a slide with the default layout and a slide with the **Title and Content** layout.

{% tabs %}
{% highlight cshtml tabtitle="index.cshtml" %}

<button type="button" onclick="addDefaultSlide()">New Slide</button>
<button type="button" onclick="addTitleAndContentSlide()">Add Title and Content Slide</button>
@Html.EJS().PptxEditor("pptxeditor").DocumentPath("https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx").Render()

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.ThumbnailView, ej.pptxeditor.Editor);

    function getPptxEditor() {
        return document.getElementById('pptxeditor').ej2_instances[0];
    }

    function addDefaultSlide() {
        getPptxEditor().newSlide();
    }

    function addTitleAndContentSlide() {
        getPptxEditor().newSlide('obj');
    }
</script>
{% endhighlight %}
{% endtabs %}

N> Use a valid slide layout identifier from the **Slide Layouts** table with the `newSlide` method. For example, `newSlide('twoObj')` adds a **Two Content** slide. Invalid identifiers will not add a slide.

## Enable or Disable Slide Reordering

Slide reordering lets users drag slides to change their order in the presentation. Set the `enableSlideDragAndDrop` property to `true` to allow reordering, or to `false` to keep the slide order fixed. The default value enables reordering.

The following example adds buttons that turn slide reordering on and off.

{% tabs %}
{% highlight cshtml tabtitle="index.cshtml" %}

<button type="button" onclick="enableDragAndDrop()">Enable Slide Reordering</button>
<button type="button" onclick="disableDragAndDrop()">Disable Slide Reordering</button>
@Html.EJS().PptxEditor("pptxeditor").DocumentPath("https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx").EnableSlideDragAndDrop(true).Render()

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.ThumbnailView, ej.pptxeditor.Editor);

    function getPptxEditor() {
        return document.getElementById('pptxeditor').ej2_instances[0];
    }

    function enableDragAndDrop() {
        var pptxeditor = getPptxEditor();
        pptxeditor.enableSlideDragAndDrop = true;
        pptxeditor.dataBind();
    }

    function disableDragAndDrop() {
        var pptxeditor = getPptxEditor();
        pptxeditor.enableSlideDragAndDrop = false;
        pptxeditor.dataBind();
    }
</script>
{% endhighlight %}
{% highlight c# tabtitle="HomeController.cs" %}

public ActionResult Index()
{
    return View();
}

{% endhighlight %}
{% endtabs %}
