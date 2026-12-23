---
layout: post
title: Magnification in Angular PPTX Editor | Syncfusion
description: Zoom a presentation in the Angular PPTX Editor from the status bar and ribbon, fit the slide to the window, and enable or disable zooming.
control: Magnification
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Magnification in Angular PPTX Editor

The Angular PPTX Editor provides magnification so you can enlarge or reduce the slide in the view area. You can zoom from the status bar, fit to window and zoom dropdown from View ribbon.

Zooming is available when the `MagnificationService` module is provided and [enableMagnification](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enablemagnification) is `true`. By default, [enableMagnification](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enablemagnification) is `true` and `zoom` is `100`. The supported range is **10%** to **400%**. Values outside that range are clamped, and an invalid value is ignored.

![Zooming](../images/Zooming.png)

## Public Methods

* [zoomIn](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomin) - Increases the current zoom level by 10 percentage points.
* [zoomOut](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomout) - Decreases the current zoom level by 10 percentage points.
* [setZoom](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#setzoom) - Sets the zoom level to the specified percentage.
* [zoomTo100](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomto100) - Sets the zoom level to 100%.
* [fitToWindow](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#fittowindow) - Fits the entire slide within the available view area.
* [fitWidth](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#fitwidth) - Fits the slide width within the available view area.

## Zooming via status bar

The status bar at the bottom of the editor includes a zoom cluster:

* **-** zoom out icon decreases the zoom by 10 percentage points.
* The slider snaps to 25%, 50%, 75%, 100%, 125%, 150%, 200%, 300%, and 400%.
* **+** zoom in icon increases the zoom by 10 percentage points.
* The percentage label shows the current zoom.
* The fit icon fits the whole slide in the view area.

These status bar options call the editor zoom APIs. You can use the same APIs from code.

To enable magnification, provide the `MagnificationService` and add the dependent component styles from the **../node_modules/@syncfusion** package folder. Add the style references in **src/styles.css**.

{% tabs %}
{% highlight css tabtitle="CSS" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
{% endhighlight %}
{% endtabs %}

The following code shows how to enable magnification and zooming operations from the editor instance.

{% tabs %}
{% highlight html tabtitle="HTML" %}
<button type="button" (click)="zoomIn()">Zoom in</button>
<button type="button" (click)="zoomOut()">Zoom out</button>
<button type="button" (click)="setZoom()">Set 150%</button>
<ejs-pptxeditor #pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" [enableMagnification]="true"></ejs-pptxeditor>
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight ts tabtitle="TypeScript" %}
import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { MagnificationService, PptxEditorComponent, PptxEditorModule } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [MagnificationService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent {
    @ViewChild('pptxeditor')
    public pptxEditor: PptxEditorComponent;

    public zoomIn(): void {
        this.pptxEditor.zoomIn();
    }

    public zoomOut(): void {
        this.pptxEditor.zoomOut();
    }

    public setZoom(): void {
        this.pptxEditor.setZoom(150);
    }
}
{% endhighlight %}
{% endtabs %}

[zoomIn](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomin) and [zoomOut](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomout) change the current zoom by 10 percentage points. [setZoom](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#setzoom) sets an absolute percentage. [zoomTo100](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomto100) sets the zoom to 100%.

## Zooming via fit to window

**Fit to Window** scales the whole slide so it fits in the view area. Use it from:

* The fit icon on the status bar.
* **View** > **Fit to Window**.
* **View** > **Zoom** > **Fit to window**.
* **Status Bar** > **Fit to Window**.

The following code fits the slide to the window from the editor instance.

{% tabs %}
{% highlight html tabtitle="HTML" %}
<button type="button" (click)="fitToWindow()">Fit to window</button>
<ejs-pptxeditor #pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" [enableMagnification]="true"></ejs-pptxeditor>
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight ts tabtitle="TypeScript" %}
import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { MagnificationService, PptxEditorComponent, PptxEditorModule } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [MagnificationService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent {
    @ViewChild('pptxeditor')
    public pptxEditor: PptxEditorComponent;

    public fitToWindow(): void {
        this.pptxEditor.fitToWindow();
    }
}
{% endhighlight %}
{% endtabs %}

## Zooming via ribbon

The **View** tab **Zoom** group provides:

| Command | Behavior |
| --- | --- |
| Zoom > Fit to window | Fits the whole slide in the view area. |
| Zoom > Fit to width | Fits the slide width in the view area. |
| Zoom > 200%, 150%, 100%, 75%, 50% | Sets that zoom percentage. |
| Zoom > Zoom... | Opens the Zoom dialog for fit options, presets, and a custom percentage. |
| Fit to Window | Fits the whole slide in the view area. |

## Zoom change event

The [zoomChange](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomchange) event is raised after the effective zoom percentage changes. `zoomType` is `percentage` for [setZoom](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#setzoom), [zoomIn](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomin), [zoomOut](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomout), and [zoomTo100](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#zoomto100), and `fit` for a fit layout.

{% tabs %}
{% highlight html tabtitle="HTML" %}
<ejs-pptxeditor #pptxeditor [enableMagnification]="true" (zoomChange)="onZoomChange($event)" documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"></ejs-pptxeditor>
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight ts tabtitle="TypeScript" %}
import { Component, ViewEncapsulation } from '@angular/core';
import { MagnificationService, PptxEditorModule } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [MagnificationService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent {
    public onZoomChange(args: { previousZoom: number; newZoom: number; zoomType: string }): void {
        // args.previousZoom, args.newZoom, args.zoomType
        console.log(args.previousZoom + ' -> ' + args.newZoom);
    }
}
{% endhighlight %}
{% endtabs %}

## Enable or disable zooming

Zoom APIs and the status-bar zoom controls are active only when the `Magnification` module is provided and [enableMagnification](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enablemagnification) is `true`. Set [enableMagnification](https://ej2.syncfusion.com/angular/documentation/api/pptxeditor/index-default#enablemagnification) to `false` to make disable zooming. The status-bar fit button, zoom step buttons, and zoom slider stay visible but are disabled.

{% tabs %}
{% highlight html tabtitle="HTML" %}
<button (click)="disableZoom()">Disable zoom</button>
<button (click)="enableZoom()">Enable zoom</button>
<ejs-pptxeditor #pptxeditor [enableMagnification]="true"></ejs-pptxeditor>
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight ts tabtitle="TypeScript" %}
import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { MagnificationService, PptxEditorComponent, PptxEditorModule, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [MagnificationService, ToolbarService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent {
    @ViewChild('pptxeditor')
    public pptxEditor: PptxEditorComponent;

    public disableZoom(): void {
        this.pptxEditor.enableMagnification = false;
    }

    public enableZoom(): void {
        this.pptxEditor.enableMagnification = true;
    }
}
{% endhighlight %}
{% endtabs %}
