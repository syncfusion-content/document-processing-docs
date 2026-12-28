---
layout: post
title: Notes in Angular PPTX Editor | Syncfusion
description: Learn how to show, hide, and read speaker notes in the Angular PPTX Editor using built-in APIs for note pane management.
platform: document-processing
control: Notes
documentation: ug
---

# Notes in Angular PPTX Editor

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
{% highlight ts tabtitle="app.ts" %}

import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService
} from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    template: `<div class="content-wrapper">
        <button id="showNotes" (click)="showNotes()">Show Notes</button>
        <button id="hideNotes" (click)="hideNotes()">Hide Notes</button>
        <ejs-pptxeditor #pptxEditor id="container" documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    </div>`,
    encapsulation: ViewEncapsulation.None,
    styleUrl: './app.css',
    standalone: true,
    imports: [PptxEditorComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService]
})

export class App {
    @ViewChild('pptxEditor') public pptxEditor!: PptxEditorComponent;

    showNotes(): void {
        this.pptxEditor.showNotes();
    }

    hideNotes(): void {
        this.pptxEditor.hideNotes();
    }
}

{% endhighlight %}
{% endtabs %}
