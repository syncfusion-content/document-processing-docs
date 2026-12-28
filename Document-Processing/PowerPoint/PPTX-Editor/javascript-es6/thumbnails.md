---
layout: post
title: Thumbnails in TypeScript PPTX Editor | Syncfusion
description: Learn how to enable or disable the thumbnail pane, customize its size, and manage slide navigation in the TypeScript PPTX Editor.
platform: document-processing
control: Thumbnails
documentation: ug
domainurl: ##DomainURL##
---

# Thumbnails in TypeScript PPTX Editor

The thumbnail pane displays a scrollable list of slide previews on the left side of the editor. Selecting a thumbnail navigates to the corresponding slide. The thumbnail pane is available when the `ThumbnailViewService` is injected and [enableThumbnail](https://ej2.syncfusion.com/documentation/api/pptxeditor/index-default#enablethumbnail) is set to `true`.

## Enable or disable thumbnails

Provide `ThumbnailViewService` and set [enableThumbnail](https://ej2.syncfusion.com/documentation/api/pptxeditor/index-default#enablethumbnail) to `true` to display the thumbnail pane. The default value is true. Set [enableThumbnail](https://ej2.syncfusion.com/documentation/api/pptxeditor/index-default#enablethumbnail) to `false` to hide the pane. Changing this property at runtime shows or hides the pane without reloading the presentation.

The [thumbnailPanelVisible](https://ej2.syncfusion.com/documentation/api/pptxeditor/index-default#thumbnailpanelvisible) property controls whether the thumbnail pane is expanded or collapsed while the feature remains enabled. The default value is true. On view ports narrower than 768 px, the pane is initially collapsed unless the user has previously changed its visibility state.

You can also toggle the thumbnail pane using the Thumbnails option in the View tab. This option is available when ToolbarService is injected and [enableToolbar](https://ej2.syncfusion.com/documentation/api/pptxeditor/index-default#enabletoolbar) is set to `true`.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
import { PptxEditor, ThumbnailView, Toolbar } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(ThumbnailView, Toolbar);

let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx',
    enableThumbnail: true,
    thumbnailPanelVisible: true,
    enableToolbar: true
});
pptxEditor.appendTo('#pptxEditor');
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <title>Syncfusion TypeScript PPTX Editor</title>
    <!-- Add your style references here -->
</head>
<body>
    <!-- Element that renders the PPTX Editor -->
    <div id='pptxEditor'></div>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>
{% endhighlight %}
{% endtabs %}

## Resize thumbnail panel width

The [thumbnailPanelWidth](https://ej2.syncfusion.com/documentation/api/pptxeditor/index-default#thumbnailpanelwidth) property controls the width of the thumbnail pane in CSS pixels. The default value is 184, and supported values range from 120 to 240. Values outside this range are automatically clamped. If a non-numeric value is provided, it is ignored and the default width is retained.

Users can also resize the thumbnail pane using the resize handle on the pane edge. Keyboard arrow keys can be used on the resize handle to adjust the width. When [enableRtl](https://ej2.syncfusion.com/documentation/api/pptxeditor/index-default#enablertl) is set to `true`, the resize behavior automatically follows the right-to-left layout.

The thumbnail pane displays a vertically scrollable list of slide previews when the slides exceed the available space. The scrollbar is built into the thumbnail list and cannot be enabled or disabled separately. Increasing the pane width enlarges the slide previews, while the preview height automatically maintains the slide's aspect ratio.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
import { PptxEditor, ThumbnailView } from '@syncfusion/ej2-pptxeditor';

PptxEditor.Inject(ThumbnailView);

let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx',
    enableThumbnail: true,
    thumbnailPanelWidth: 200
});
pptxEditor.appendTo('#pptxEditor');
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
    <title>Syncfusion TypeScript PPTX Editor</title>
    <!-- Add your style references here -->
</head>
<body>
    <!-- Element that renders the PPTX Editor -->
    <div id='pptxEditor'></div>
    <script src="index.js" type="text/javascript"></script>
</body>
</html>
{% endhighlight %}
{% endtabs %}
