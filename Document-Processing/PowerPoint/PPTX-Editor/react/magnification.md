---
layout: post
title: Magnification in React PPTX Editor | Syncfusion
description: Zoom a presentation in the React PPTX Editor from the status bar and ribbon, fit the slide to the window, and enable or disable zooming.
control: Magnification
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Magnification in React PPTX Editor

The React PPTX Editor provides magnification so you can enlarge or reduce the slide in the view area. You can zoom from the status bar, fit to window and zoom dropdown from View ribbon.

Zooming is available when the `Magnification` module is injected and [enableMagnification](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enablemagnification) is `true`. By default, [enableMagnification](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enablemagnification) is `true` and `zoom` is `100`. The supported range is **10%** to **400%**. Values outside that range are clamped, and an invalid value is ignored.

## Public Methods

* [zoomIn](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomin) - Increases the current zoom level by 10 percentage points.
* [zoomOut](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomout) - Decreases the current zoom level by 10 percentage points.
* [setZoom](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#setzoom) - Sets the zoom level to the specified percentage.
* [zoomTo100](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomto100) - Sets the zoom level to 100%.
* [fitToWindow](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#fittowindow) - Fits the entire slide within the available view area.
* [fitWidth](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#fitwidth) - Fits the slide width within the available view area.

## Zooming via status bar

The status bar at the bottom of the editor includes a zoom cluster:

* **-** zoom out icon decreases the zoom by 10 percentage points.
* The slider snaps to 25%, 50%, 75%, 100%, 125%, 150%, 200%, 300%, and 400%.
* **+** zoom in icon increases the zoom by 10 percentage points.
* The percentage label shows the current zoom.
* The fit icon fits the whole slide in the view area.

These status bar options call the editor zoom APIs. You can use the same APIs from code.

The following code shows how to enable magnification and zooming operations from the editor instance.

{% tabs %}
{% highlight css tabtitle="CSS" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight jsx tabtitle="JSX" %}
import * as React from 'react';
import { PptxEditorComponent, Inject, Magnification } from '@syncfusion/ej2-react-pptxeditor';

function App() {
    let pptxEditor;
    return (
        <div className="control-pane">
            <button type="button" onClick={() => pptxEditor.zoomIn()}>Zoom in</button>
            <button type="button" onClick={() => pptxEditor.zoomOut()}>Zoom out</button>
            <button type="button" onClick={() => pptxEditor.setZoom(150)}>Set 150%</button>
            <PptxEditorComponent documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                ref={(scope) => { pptxEditor = scope; }}
                enableMagnification={true}
                zoom={100}>
                <Inject services={[Magnification]} />
            </PptxEditorComponent>
        </div>
    );
}
export default App;
{% endhighlight %}
{% endtabs %}

[zoomIn](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomin) and [zoomOut](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomout) change the current zoom by 10 percentage points. [setZoom](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#setzoom) sets an absolute percentage. [zoomTo100](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomto100) sets the zoom to 100%.

## Zooming via fit to window

**Fit to Window** scales the whole slide so it fits in the view area. Use it from:

* The fit icon on the status bar.
* **View** > **Fit to Window**.
* **View** > **Zoom** > **Fit to window**.
* **Status Bar** > **Fit to Window**.

The following code fits the slide to the window from the editor instance.

{% tabs %}
{% highlight jsx tabtitle="JSX" %}
import * as React from 'react';
import { PptxEditorComponent, Inject, Magnification } from '@syncfusion/ej2-react-pptxeditor';

function App() {
    let pptxEditor;
    return (
        <div className="control-pane">
            <button type="button" onClick={() => pptxEditor.fitToWindow()}>Fit to window</button>
            <PptxEditorComponent documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                ref={(scope) => { pptxEditor = scope; }}
                enableMagnification={true}>
                <Inject services={[Magnification]} />
            </PptxEditorComponent>
        </div>
    );
}
export default App;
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

The [zoomChange](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomchange) event is raised after the effective zoom percentage changes. `zoomType` is `percentage` for [setZoom](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#setzoom), [zoomIn](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomin), [zoomOut](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomout), and [zoomTo100](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#zoomto100), and `fit` for a fit layout.

{% tabs %}
{% highlight jsx tabtitle="JSX" %}
import * as React from 'react';
import { PptxEditorComponent, Inject, Magnification } from '@syncfusion/ej2-react-pptxeditor';

function App() {
    const onZoomChange = (args: { previousZoom: number; newZoom: number }) => {
        // args.previousZoom, args.newZoom, args.zoomType
        console.log(args.previousZoom + ' -> ' + args.newZoom);
    };
    return (
        <div className="control-pane">
            <PptxEditorComponent documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" enableMagnification={true} zoomChange={onZoomChange}>
                <Inject services={[Magnification]} />
            </PptxEditorComponent>
        </div>
    );
}
export default App;
{% endhighlight %}
{% endtabs %}

## Enable or disable zooming

Zoom APIs and the status-bar zoom controls are active only when the `Magnification` module is provided and [enableMagnification](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enablemagnification) is `true`. Set [enableMagnification](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enablemagnification) to `false` to make disable zooming. The status-bar fit button, zoom step buttons, and zoom slider stay visible but are disabled.

{% tabs %}
{% highlight jsx tabtitle="JSX" %}
import * as React from 'react';
import { useRef } from 'react';
import { PptxEditorComponent, Inject, Magnification, Toolbar } from '@syncfusion/ej2-react-pptxeditor';

function App() {
    const pptxEditor = useRef<PptxEditorComponent documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" | null>(null);
    const disableZoom = () => {
        if (pptxEditor.current) {
            pptxEditor.current.enableMagnification = false;
        }
    };
    const enableZoom = () => {
        if (pptxEditor.current) {
            pptxEditor.current.enableMagnification = true;
        }
    };
    return (
        <div className="control-pane">
            <button onClick={disableZoom}>Disable zoom</button>
            <button onClick={enableZoom}>Enable zoom</button>
            <PptxEditorComponent documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" ref={pptxEditor} enableMagnification={true}>
                <Inject services={[Magnification, Toolbar]} />
            </PptxEditorComponent>
        </div>
    );
}
export default App;
{% endhighlight %}
{% endtabs %}
