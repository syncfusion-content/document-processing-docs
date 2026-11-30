---
layout: post
title: Override Keyboard Shortcuts in Angular PPTX Editor | Syncfusion
description: Override default keyboard shortcuts in Syncfusion Angular PPTX Editor to customize user interactions and implement application-specific commands.
platform: document-processing
control: Override Keyboard Shortcuts
documentation: ug
---

# How to Override Keyboard Shortcuts in Angular PPTX Editor

[Angular PPTX Editor](https://www.syncfusion.com/pptx-editor-sdk/angular-pptx-editor) triggers the `keyDown` event every time a key is pressed and provides an instance of `PptxEditorKeyDownEventArgs`. You can use the `isHandled` property to override the keyboard shortcut behavior.

## Prevent the default keyboard shortcut

The following code shows how to prevent the `Ctrl + C` keyboard shortcut for copying selected content in the PPTX Editor.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
import { Component, ViewEncapsulation } from '@angular/core';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService,
    PptxEditorKeyDownEventArgs
} from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-container',
    template: `<ejs-pptxeditor #pptx_editor style="width:100%;display:block" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" (keyDown)="onKeyDown($event)"></ejs-pptxeditor>`,
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService]
})

export class AppComponent {

    public onKeyDown(args: PptxEditorKeyDownEventArgs): void {
          let keyCode: number = args.event.which || args.event.keyCode;
          let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
          //67 is the character code for 'C'
          if (isCtrlKey && keyCode === 67) {
              //To prevent copy operation set isHandled to true
              args.isHandled = true;
              args.event.preventDefault();
          }
    }
}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import 'zone.js';
bootstrapApplication(AppComponent).catch((err) => console.error(err));
{% endhighlight %}
{% endtabs %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService,
    PptxEditorKeyDownEventArgs
} from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-container',
    template: `<ejs-pptxeditor #pptx_editor style="width:100%;display:block" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" [enableSlideShow]=true (keyDown)="onKeyDown($event)"></ejs-pptxeditor>`,
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService]
})

export class AppComponent {
    @ViewChild('pptx_editor')
    public pptxEditor?: PptxEditorComponent;

    public onKeyDown(args: PptxEditorKeyDownEventArgs): void {
          let keyCode: number = args.event.which || args.event.keyCode;
          let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
          let isEnterKey: boolean = keyCode === 13;

          // 116 is the character code for 'F5'
          if (!isCtrlKey && keyCode === 116) {
              // Override default F5 action and start the slide show from the current slide
              args.isHandled = true;
              args.event.preventDefault();
              this.pptxEditor!.startSlideShowFromCurrent();
          } else if (isCtrlKey && isEnterKey) {
              // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
              args.isHandled = true;
              this.pptxEditor!.startSlideShowFromBeginning();
          }
    }
}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import 'zone.js';
bootstrapApplication(AppComponent).catch((err) => console.error(err));
{% endhighlight %}
{% endtabs %}
