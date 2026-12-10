---
layout: post
title: Slide Show in Angular PPTX Editor | Syncfusion
description: Slide Show in Angular PPTX Editor starts a presentation from the beginning, from the current slide, or in Presenter View.
control: SlideShow
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Slide Show in Angular PPTX Editor

The Slide Show tab starts a full-screen presentation of the loaded slides. It includes **From Beginning**, **From Current Slide**, and **Presenter View**. The same options are available in the **Present** dropdown.

Slide Show is available only when the `SlideShow` module is injected and `enableSlideShow` is `true`. By default, `enableSlideShow` is `true`. If the module is not injected, or `enableSlideShow` is `false`, the Slide Show actions are unavailable. They also have no effect when no presentation is loaded.

N> Slides are rendered as HTML, CSS, and SVG. Slide transitions and animations are not played.

## From Beginning

**From Beginning** starts the presentation at the first slide.

The following example injects the `SlideShow` module and starts the presentation from the first slide after the presentation is created.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}

import { Component, ViewEncapsulation, ViewChild, OnInit } from '@angular/core';
import { PptxEditorComponent, SlideShowService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-pptxeditor
            #pptx_editor
            id="pptx-editor"
            style="display:block"
            [enableSlideShow]="true"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    `,
    encapsulation: ViewEncapsulation.None,
    imports: [PptxEditorComponent],
    providers: [SlideShowService]
})
export class AppComponent implements OnInit {
    @ViewChild('pptx_editor')
    public pptxEditor?: PptxEditorComponent;

    ngOnInit(): void {
        window.addEventListener('load', () => {
            this.pptxEditor?.startSlideShowFromBeginning();
        });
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

## From Current Slide

**From Current Slide** starts the presentation at the slide that is currently selected in the editor.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}

import { Component, ViewEncapsulation, ViewChild, OnInit } from '@angular/core';
import { PptxEditorComponent, SlideShowService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-pptxeditor
            #pptx_editor
            id="pptx-editor"
            style="display:block"
            [enableSlideShow]="true"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    `,
    encapsulation: ViewEncapsulation.None,
    imports: [PptxEditorComponent],
    providers: [SlideShowService]
})
export class AppComponent implements OnInit {
    @ViewChild('pptx_editor')
    public pptxEditor?: PptxEditorComponent;

    ngOnInit(): void {
        window.addEventListener('load', () => {
            this.pptxEditor?.startSlideShowFromCurrent();
        });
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

## Presenter View

**Presenter View** opens the presenter panel for the running presentation. If a presentation is not already running, the editor starts one from the current slide and then opens Presenter View.

Presenter View shows the current slide, the next slide, speaker notes when they are available, a timer, and the slide counter. It also provides previous, next, and jump actions. Closing Presenter View keeps the presentation running.

N> Presenter View is an in-page panel. It does not open a separate window.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}

import { Component, ViewEncapsulation, ViewChild, OnInit } from '@angular/core';
import { PptxEditorComponent, SlideShowService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-pptxeditor
            #pptx_editor
            id="pptx-editor"
            style="display:block"
            [enableSlideShow]="true"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    `,
    encapsulation: ViewEncapsulation.None,
    imports: [PptxEditorComponent],
    providers: [SlideShowService]
})
export class AppComponent implements OnInit {
    @ViewChild('pptx_editor')
    public pptxEditor?: PptxEditorComponent;

    ngOnInit(): void {
        window.addEventListener('load', () => {
            this.pptxEditor?.startPresenterView();
        });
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


## Present Dropdown

The **Present** dropdown in the Slide Show toolbar provides the same three options: **From Beginning**, **From Current Slide**, and **Presenter View**.

## Enable or Disable Slide Show

The following example demonstrates how to disable the slide show. `enableSlideShow` controls whether Slide Show is available. The default value is `true`, so Slide Show works when the `SlideShow` module is injected. Set `enableSlideShow` to `false` to disable it. Slide Show actions then have no effect.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}

import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { PptxEditorComponent, SlideShowService, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-pptxeditor
            #pptx_editor
            id="pptx-editor"
            style="display:block"
            [enableSlideShow]="false"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    `,
    encapsulation: ViewEncapsulation.None,
    imports: [PptxEditorComponent],
    providers: [SlideShowService, ToolbarService]
})
export class AppComponent {
    @ViewChild('pptx_editor')
    public pptxEditor?: PptxEditorComponent;
}

{% endhighlight %}
{% endtabs %}
