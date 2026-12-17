---
layout: post
title: Restrict Editing in Angular PPTX Editor | Syncfusion
description: Learn how to open a presentation in read-only mode in the Angular PPTX Editor so that viewers can review slides without changing their content.
platform: document-processing
control: Restrict Editing
documentation: ug
domainurl: ##DomainURL##
---

# Restrict Editing in Angular PPTX Editor

The Restrict Editing feature lets you control how users can change a presentation in the Angular PPTX Editor. You can open a presentation as read-only so that viewers can review slides without changing their content.

## Read-only mode

Read-only mode stops users from modifying presentation content. Text, shapes, tables, and images can still be viewed, and the editing overlay, keyboard editing shortcuts, drag, paste, and programmatic editing methods are turned off.

To enable read-only mode, inject the `EditorService` and set the `enableEditor` property to `false`. The loaded presentation is kept, and copy and text selection continue to follow the `enableCopy` and `enableTextSelection` properties.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
import { Component, ViewChild } from '@angular/core';
import {
  PptxEditorComponent, EditorService, MagnificationService, NavigationService,
  PrintService, SlideShowService, ThumbnailViewService, ToolbarService
} from '@syncfusion/ej2-angular-pptxeditor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [PptxEditorComponent],
  providers: [
    EditorService, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService
  ]
})
export class AppComponent {
  @ViewChild('pptxeditor') editor!: PptxEditorComponent;
}
{% endhighlight %}
{% highlight html tabtitle="app.html" %}
<div class="content-wrapper">
  <ejs-pptxeditor #pptxeditor id="pptxEditor" documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" [enableEditor]="false"></ejs-pptxeditor>
</div>
{% endhighlight %}
{% endtabs %}

> **Note:** `EditorService` must stay in `providers` so that the `Editor` module is injected. Without it, `enableEditor` has no effect because editing is active only when the module is present and `enableEditor` is `true`.
