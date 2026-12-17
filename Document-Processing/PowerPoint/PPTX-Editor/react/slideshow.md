---
layout: post
title: Slide Show in React PPTX Editor | Syncfusion
description: Slide Show in React PPTX Editor starts a presentation from the beginning, from the current slide, or in Presenter View.
control: SlideShow
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Slide Show in React PPTX Editor

The Slide Show tab allows you to present the loaded presentation in full-screen mode. It includes the following options:

**From Beginning** - Starts the slide show from the first slide.
**From Current Slide** - Starts the slide show from the currently selected slide.
**Presenter View** - Opens Presenter View with speaker notes and presentation controls.

These options are also available from the Present dropdown.

Slide Show functionality is available only when the `SlideShow` module is injected and [enableSlideShow](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enableslideshow) is set to `true`. The default value of [enableSlideShow](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enableslideshow) is `true`. If the module is not injected or [enableSlideShow](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enableslideshow) is set to `false`, Slide Show commands are unavailable. These commands also have no effect when no presentation is loaded.

N> Slides are rendered using HTML, CSS, and SVG. PowerPoint slide transitions and animations are currently not supported during Slide Show playback.

## From Beginning

**From Beginning** starts the presentation at the first slide.

![SlideShow View](../images/SlideShowView.png)

The following example injects the `SlideShow` module and starts the presentation from the first slide after the presentation is created.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}

import * as React from 'react';
import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { PptxEditorComponent, SlideShow } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(SlideShow);

function App() {
    let editor: PptxEditorComponent;
    useEffect(() => {
        window.addEventListener('load', () => {
            editor.startSlideShowFromBeginning();
        });
    }, []);
    return (
        <PptxEditorComponent
            id="pptx-editor"
            ref={(scope: PptxEditorComponent) => { editor = scope; }}
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
            enableSlideShow={true}
        />
    );
}
export default App;
createRoot(document.getElementById('sample')).render(<App />);

{% endhighlight %}
{% endtabs %}

## From Current Slide

**From Current Slide** starts the presentation at the slide that is currently selected in the editor.

The following example injects the `SlideShow` module and starts the presentation from the current slide after the presentation is created.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}

import * as React from 'react';
import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { PptxEditorComponent, SlideShow } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(SlideShow);

function App() {
    let editor: PptxEditorComponent;
    useEffect(() => {
        window.addEventListener('load', () => {
            editor.startSlideShowFromCurrent();
        });
    }, []);
    return (
            <PptxEditorComponent
                id="pptx-editor"
                ref={(scope: PptxEditorComponent) => { editor = scope; }}
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                enableSlideShow={true}
            />
    );
}
export default App;
createRoot(document.getElementById('sample')).render(<App />);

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

The following example injects the `SlideShow` module and starts the presentation in Presenter View from the first slide after the presentation is created.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}

import * as React from 'react';
import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { PptxEditorComponent, SlideShow } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(SlideShow);

function App() {
    let editor: PptxEditorComponent;
    useEffect(() => {
        window.addEventListener('load', () => {
            editor.startPresenterView();
        });
    }, []);
    return (
            <PptxEditorComponent
                id="pptx-editor"
                ref={(scope: PptxEditorComponent) => { editor = scope; }}
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                enableSlideShow={true}
            />
    );
}
export default App;
createRoot(document.getElementById('sample')).render(<App />);

{% endhighlight %}
{% endtabs %}


## Present Dropdown

The **Present** dropdown in the Slide Show toolbar provides the same three options: **From Beginning**, **From Current Slide**, and **Presenter View**.

![Presenter Dropdown](../images/PresenterDropdown.png)

## Enable or Disable Slide Show

The following example demonstrates how to disable the slide show. [enableSlideShow](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enableslideshow) controls whether Slide Show is available. The default value is `true`, so Slide Show works when the `SlideShow` module is injected. Set [enableSlideShow](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enableslideshow) to `false` to disable it. Slide Show actions then have no effect.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}

import * as React from 'react';
import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { PptxEditorComponent, SlideShow } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(SlideShow);

function App() {
    return (
        <PptxEditorComponent
            id="pptx-editor"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
            enableSlideShow={false}
        />
    );
}
export default App;
createRoot(document.getElementById('sample')).render(<App />);

{% endhighlight %}
{% endtabs %}
