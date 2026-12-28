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

The Slide Show tab allows you to present the loaded presentation in full-screen mode. It includes the following options:

**From Beginning** - Starts the slide show from the first slide.
**From Current Slide** - Starts the slide show from the currently selected slide.
**Presenter View** - Opens Presenter View with speaker notes and presentation controls.

These options are also available from the Present dropdown.

Slide Show functionality is available only when the `SlideShowService` module is injected and [enableSlideShow](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enableslideshow) is set to `true`. The default value of [enableSlideShow](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enableslideshow) is `true`. If the module is not injected or [enableSlideShow](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enableslideshow) is set to `false`, Slide Show commands are unavailable. These commands also have no effect when no presentation is loaded.

N> Slides are rendered using HTML, CSS, and SVG. PowerPoint slide transitions and animations are currently not supported during Slide Show playback.

## From Beginning

**From Beginning** starts the presentation at the first slide.

![SlideShow View](../images/SlideShowView.png)

The following example injects the `SlideShowService` module and starts the presentation from the first slide after the presentation is created.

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

The following example injects the `SlideShowService` module and starts the presentation from the current slide after the presentation is created.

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

**Presenter View** opens the presenter panel for the currently running presentation. If a slide show is not already running, the PPTX Editor automatically starts the presentation from the current slide and then opens Presenter View.

Presenter View provides the following information and controls:

* Current slide preview
* Next slide preview
* Speaker notes (when available)
* Presentation timer
* Slide counter
* Previous slide navigation
* Next slide navigation
* Jump-to-slide navigation

![Slide Presenter View](../images/SlidePresenterView.png)

The following example injects the `SlideShowService` module and starts the presentation in Presenter View from the first slide after the presentation is created.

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

![Presenter Dropdown](../images/PresenterDropdown.png)

## Enable or Disable Slide Show

The following example demonstrates how to disable the slide show. [enableSlideShow](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enableslideshow) controls whether Slide Show is available. The default value is `true`, so Slide Show works when the `SlideShowService` module is injected. Set [enableSlideShow](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enableslideshow) to `false` to disable it. Slide Show actions then have no effect.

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
