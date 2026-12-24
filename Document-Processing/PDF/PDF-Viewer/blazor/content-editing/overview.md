---
layout: post
title: Content Editing Overview in Blazor PDF Viewer | Syncfusion
description: Learn how to edit existing text and images and add new text and images in a loaded PDF using the content editing feature of the Blazor PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
---

# Content Editing Overview in Blazor PDF Viewer

The Blazor PDF Viewer (SfPdfViewer2) can edit the text and images of a loaded PDF document. You can also add new text and images to the document. Every operation is available in the user interface and through the API.

## Key capabilities

* Edit existing text, and change its font family, font size, bold, italic, underline, strikethrough, alignment, and font color.
* Move and resize existing text and images.
* Bring overlapping text forward or send it backward.
* Delete text and images.
* Add new text and images by using the toolbar or the API.
* Retrieve the text and image content of the document.
* Load custom fonts for text editing.
* Respond to editing changes through events.

![Content editing mode in the Blazor PDF Viewer](../images/content-editing-overview.png)

## Enable or disable content editing

Content editing is enabled by default. To turn it off, set the `EnableContentEditor` property to `false`.

```cshtml
@using Syncfusion.Blazor.SfPdfViewer

<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%"
              EnableContentEditor="false">
</SfPdfViewer2>
```

## Enter editing mode

The primary toolbar has a content editing tool that opens the editing mode. You can also open or close the mode in code by setting the `IsContentEditorMode` property. The property supports two-way binding.

```cshtml
@using Syncfusion.Blazor.SfPdfViewer

<SfPdfViewer2 DocumentPath="https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf"
              Height="100%"
              Width="100%"
              @bind-IsContentEditorMode="IsContentEditorMode">
</SfPdfViewer2>

@code {
    private bool IsContentEditorMode { get; set; } = true;
}
```

## Learn more

* [Edit content in the user interface](./editing-in-ui)
* [Edit content programmatically](./editing-programmatically)
* [Content editing events](./events)

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/blazor-pdf-viewer-examples/tree/master/Edit%20Text%20and%20Images).