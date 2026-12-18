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

Read-only mode prevents users from modifying presentation content. Users can view slides, including text, shapes, tables, and images, without making changes.

You can enable read-only mode in two ways:

1. **Without injecting the Editor module:** Do not inject the `EditorService` to open the presentation in read-only mode.
2. **Using the enableEditor property:** Inject the `EditorService` and set the `enableEditor` property to `false` to disable editing.

### Read-only mode without injecting the Editor module

You can open a presentation in read-only mode by excluding the `EditorService` from the component's providers.

The following code example demonstrates how to open a presentation in read-only mode without injecting the `EditorService`.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
import { Component, ViewChild } from '@angular/core';
import {
  PptxEditorComponent, MagnificationService, NavigationService,
  PrintService, SlideShowService, ThumbnailViewService, ToolbarService
} from '@syncfusion/ej2-angular-pptxeditor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [PptxEditorComponent],
  providers: [
    MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService
  ]
})
export class AppComponent {
  @ViewChild('pptxeditor') editor!: PptxEditorComponent;
}
{% endhighlight %}
{% highlight html tabtitle="app.html" %}
<div class="content-wrapper">
  <ejs-pptxeditor #pptxeditor id="pptxEditor" documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"></ejs-pptxeditor>
</div>
{% endhighlight %}
{% endtabs %}

### Read-only mode using the enableEditor property

You can also enable read-only mode by injecting the `EditorService` and setting the `enableEditor` property to `false`. This allows users to view the presentation without modifying its content.

To enable read-only mode, inject the EditorService and set the enableEditor property to false. This prevents editing while allowing the presentation content to be viewed. Copying content and selecting text are controlled by the enableCopy and enableTextSelection properties.

The following code example demonstrates how to enable read-only mode using the `enableEditor` property.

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
