---
layout: post
title: Slides in Angular PPTX Editor | Syncfusion
description: Learn how to add slides to a presentation with the New Slide command, choose a slide layout, and insert a slide from code in the Syncfusion Angular PPTX Editor.
control: Slides
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Slides in Angular PPTX Editor

The Angular PPTX Editor lets users add slides to a presentation while they edit it. Each new slide uses one of nine predefined layouts, so users can start with a title, a list of content, a comparison, or a blank page. This page explains how to add a slide from the **Insert** tab, describes each slide layout, and shows how to add a slide from code with the `newSlide` method.

## Insert a New Slide

A new slide is added after the current slide. The editor makes the new slide the current slide, so the user can start editing it at once.

Use either of the following ways to add a slide:

* Select **New Slide** in the **Slides** group on the **Home** or **Insert** tab. This adds a slide that uses the **Title Slide** layout.
* Open the drop-down arrow next to **New Slide** and select a layout from the gallery. The editor adds a slide with that layout.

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

Call the `newSlide` method on the editor component to add a slide from code. The method adds the slide after the current slide. Pass a layout identifier from the table above to choose the layout. If you call the method without an argument, the editor adds a **Title Slide** layout slide.

The following example adds a slide with the default layout and a slide with the **Title and Content** layout.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
import { Component, ViewChild } from '@angular/core';
import { PptxEditorComponent, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [PptxEditorComponent],
  providers: [ToolbarService]
})
export class AppComponent {
  @ViewChild('pptxeditor') editor!: PptxEditorComponent;

  addDefaultSlide(): void {
    this.editor.newSlide();
  }

  addTitleAndContentSlide(): void {
    this.editor.newSlide('obj');
  }
}
{% endhighlight %}
{% highlight html tabtitle="app.html" %}
<button (click)="addDefaultSlide()">New Slide</button>
<button (click)="addTitleAndContentSlide()">Add Title and Content Slide</button>
<ejs-pptxeditor #pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"></ejs-pptxeditor>
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
{% endhighlight %}
{% endtabs %}

N> Use a valid slide layout identifier from the **Slide Layouts** table with the `newSlide` method. For example, `newSlide('twoObj')` adds a **Two Content** slide. Invalid identifiers will not add a slide.
