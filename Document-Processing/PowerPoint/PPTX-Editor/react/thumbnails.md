---
layout: post
title: Thumbnails in React PPTX Editor | Syncfusion
description: Learn how to enable or disable the thumbnail pane, customize its size, and manage slide navigation in the React PPTX Editor.
platform: document-processing
control: Thumbnails
documentation: ug
domainurl: ##DomainURL##
---

# Thumbnails in React PPTX Editor

The thumbnail pane displays a scrollable list of slide previews on the left side of the editor. Selecting a thumbnail navigates to the corresponding slide. The thumbnail pane is available when the `ThumbnailViewService` is injected and [enableThumbnail](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enablethumbnail) is set to `true`.

## Enable or disable thumbnails

Provide `ThumbnailViewService` and set [enableThumbnail](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enablethumbnail) to `true` to display the thumbnail pane. The default value is true. Set [enableThumbnail](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enablethumbnail) to `false` to hide the pane. Changing this property at runtime shows or hides the pane without reloading the presentation.

The [thumbnailPanelVisible](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#thumbnailpanelvisible) property controls whether the thumbnail pane is expanded or collapsed while the feature remains enabled. The default value is true. On view ports narrower than 768 px, the pane is initially collapsed unless the user has previously changed its visibility state.

You can also toggle the thumbnail pane using the Thumbnails option in the View tab. This option is available when ToolbarService is injected and [enableToolbar](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enabletoolbar) is set to `true`.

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

## Resize thumbnail panel width

The [thumbnailPanelWidth](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#thumbnailpanelwidth) property controls the width of the thumbnail pane in CSS pixels. The default value is 184, and supported values range from 120 to 240. Values outside this range are automatically clamped. If a non-numeric value is provided, it is ignored and the default width is retained.

Users can also resize the thumbnail pane using the resize handle on the pane edge. Keyboard arrow keys can be used on the resize handle to adjust the width. When [enableRtl](https://ej2.syncfusion.com/react/documentation/api/pptxeditor/index-default#enablertl) is set to `true`, the resize behavior automatically follows the right-to-left layout.

The thumbnail pane displays a vertically scrollable list of slide previews when the slides exceed the available space. The scrollbar is built into the thumbnail list and cannot be enabled or disabled separately. Increasing the pane width enlarges the slide previews, while the preview height automatically maintains the slide's aspect ratio.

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
