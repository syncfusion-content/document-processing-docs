---
layout: post
title: Thumbnails in ASP.NET MVC PPTX Editor | Syncfusion
description: Learn how to enable or disable the thumbnail pane, customize its size, and manage slide navigation in the ASP.NET MVC PPTX Editor.
platform: document-processing
control: Thumbnails
documentation: ug
domainurl: ##DomainURL##
---

# Thumbnails in ASP.NET MVC PPTX Editor

The thumbnail pane displays a scrollable list of slide previews on the left side of the editor. Selecting a thumbnail navigates to the corresponding slide. The thumbnail pane is available when the `ThumbnailViewService` is injected and [EnableThumbnail](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableThumbnail) is set to `true`.

## Enable or disable thumbnails

Provide `ThumbnailViewService` and set [EnableThumbnail](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableThumbnail) to `true` to display the thumbnail pane. The default value is true. Set [EnableThumbnail](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableThumbnail) to `false` to hide the pane. Changing this property at runtime shows or hides the pane without reloading the presentation.

The [ThumbnailPanelVisible](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_ThumbnailPanelVisible) property controls whether the thumbnail pane is expanded or collapsed while the feature remains enabled. The default value is true. On view ports narrower than 768 px, the pane is initially collapsed unless the user has previously changed its visibility state.

You can also toggle the thumbnail pane using the Thumbnails option in the View tab. This option is available when ToolbarService is injected and [EnableToolbar](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableToolbar) is set to `true`.

{% tabs %}
{% highlight cshtml tabtitle="index.cshtml" %}
@Html.EJS().PptxEditor("pptxeditor").DocumentPath("https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx").EnableThumbnail(true).ThumbnailPanelVisible(true).EnableToolbar(true).Render()

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.ThumbnailView, ej.pptxeditor.Toolbar);
</script>
{% endhighlight %}
{% endtabs %}

## Resize thumbnail panel width

The [ThumbnailPanelWidth](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_ThumbnailPanelWidth) property controls the width of the thumbnail pane in CSS pixels. The default value is 184, and supported values range from 120 to 240. Values outside this range are automatically clamped. If a non-numeric value is provided, it is ignored and the default width is retained.

Users can also resize the thumbnail pane using the resize handle on the pane edge. Keyboard arrow keys can be used on the resize handle to adjust the width. When [EnableRtl](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.PptxEditor.PptxEditor.html#Syncfusion_EJ2_PptxEditor_PptxEditor_EnableRtl) is set to `true`, the resize behavior automatically follows the right-to-left layout.

The thumbnail pane displays a vertically scrollable list of slide previews when the slides exceed the available space. The scrollbar is built into the thumbnail list and cannot be enabled or disabled separately. Increasing the pane width enlarges the slide previews, while the preview height automatically maintains the slide's aspect ratio.

{% tabs %}
{% highlight cshtml tabtitle="index.cshtml" %}
@Html.EJS().PptxEditor("pptxeditor").DocumentPath("https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx").EnableThumbnail(true).ThumbnailPanelWidth(200).Render()

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.ThumbnailView);
</script>
{% endhighlight %}
{% endtabs %}
