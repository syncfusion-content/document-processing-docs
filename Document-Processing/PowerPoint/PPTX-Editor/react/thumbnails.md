---
layout: post
title: Thumbnails in React PPTX Editor | Syncfusion
description: Learn how to enable or disable the thumbnail panel and set its size in the React PPTX Editor.
platform: document-processing
control: Thumbnails
documentation: ug
domainurl: ##DomainURL##
---

# Thumbnails in React PPTX Editor

The thumbnail panel shows a scrollable list of slide previews on the left of the editor. Selecting a thumbnail opens that slide. The panel is available when the `ThumbnailView` module is injected and `enableThumbnail` is `true`.

## Enable or disable thumbnails

Inject `ThumbnailView` and set `enableThumbnail` to show the panel. The default value is `true`. Set `enableThumbnail` to `false` to remove the panel. Changing the property at runtime mounts or removes the panel without reloading the presentation.

`thumbnailPanelVisible` expands or collapses the panel while the feature stays enabled. The default is `true`. On a host narrower than 768 px the panel starts collapsed unless the user has already shown or hidden it.

The View tab Show group also has a Thumbnails toggle. That item needs the `Toolbar` module and `enableToolbar`.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { PptxEditorComponent, Inject, ThumbnailView, Toolbar } from '@syncfusion/ej2-react-pptxeditor';

function Default() {
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                    enableThumbnail={true}
                    thumbnailPanelVisible={true}
                    enableToolbar={true}>
                    <Inject services={[ThumbnailView, Toolbar]} />
                </PptxEditorComponent>
            </div>
        </div>
    );
}
export default Default;
const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { PptxEditorComponent, Inject, ThumbnailView, Toolbar } from '@syncfusion/ej2-react-pptxeditor';

function Default() {
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                    enableThumbnail={true}
                    thumbnailPanelVisible={true}
                    enableToolbar={true}>
                    <Inject services={[ThumbnailView, Toolbar]} />
                </PptxEditorComponent>
            </div>
        </div>
    );
}
export default Default;
const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Syncfusion React PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Essential JS 2 for React Components" />
    <link rel="stylesheet" href="https://cdn.syncfusion.com/ej2/material3.css" />
    <link rel="stylesheet" href="https://cdn.syncfusion.com/ej2/ej2-react-pptxeditor/styles/material3.css" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <div id="sample"></div>
</body>

</html>
{% endhighlight %}
{% endtabs %}

To turn the feature off, set `enableThumbnail` to `false` and omit `ThumbnailView` from `Inject`. Without the module, the thumbnail panel is not available.

## Size and scrollbar

`thumbnailPanelWidth` sets the panel width in CSS pixels. The value is clamped to 120-240. The default is 184. A value outside the range is clamped. A non-numeric value is ignored and the width stays at the default.

The resize handle on the panel edge changes the same width. Arrow keys on the handle also resize it. The width follows the right-to-left setting when `enableRtl` is `true`.

The thumbnail list scrolls vertically when the slides do not fit in the panel. The scrollbar is part of the list. It is not a separate module, and there is no property to show or hide it. Widening the panel makes each preview larger. The preview height follows the slide aspect ratio.

{% tabs %}
{% highlight js tabtitle="index.jsx" %}
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { PptxEditorComponent, Inject, ThumbnailView } from '@syncfusion/ej2-react-pptxeditor';

function Default() {
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                    enableThumbnail={true}
                    thumbnailPanelWidth={200}>
                    <Inject services={[ThumbnailView]} />
                </PptxEditorComponent>
            </div>
        </div>
    );
}
export default Default;
const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% highlight ts tabtitle="index.tsx" %}
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { PptxEditorComponent, Inject, ThumbnailView } from '@syncfusion/ej2-react-pptxeditor';

function Default() {
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
                    enableThumbnail={true}
                    thumbnailPanelWidth={200}>
                    <Inject services={[ThumbnailView]} />
                </PptxEditorComponent>
            </div>
        </div>
    );
}
export default Default;
const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html lang="en">

<head>
    <title>Syncfusion React PPTX Editor</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Essential JS 2 for React Components" />
    <link rel="stylesheet" href="https://cdn.syncfusion.com/ej2/material3.css" />
    <link rel="stylesheet" href="https://cdn.syncfusion.com/ej2/ej2-react-pptxeditor/styles/material3.css" />
    <script src="https://cdnjs.cloudflare.com/ajax/libs/systemjs/0.19.38/system.js"></script>
    <script src="systemjs.config.js"></script>
</head>

<body>
    <div id="sample"></div>
</body>

</html>
{% endhighlight %}
{% endtabs %}
