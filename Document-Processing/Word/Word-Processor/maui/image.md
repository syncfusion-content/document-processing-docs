---
layout: post
title: Images in .NET MAUI DOCX Editor | Syncfusion®
description: Learn about inserting images, and configuring their size, alternative text, and text wrapping, in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Images in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) supports inserting images into a document from a stream. You can set the size, alternative text, and text wrapping of the image while inserting it, and choose whether users can resize images with resize handles.

## Insert an image

Use the [`InsertImageAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertImageAsync_System_IO_Stream_Syncfusion_Maui_DocumentEditor_ImageInsertOptions_) method to insert an image at the cursor position. The method accepts a `Stream` that contains the image, and optional [`ImageInsertOptions`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ImageInsertOptions.html). The image format is detected from its content. JPEG, PNG, GIF, BMP, WebP, and SVG images are supported, and an image in another format is inserted as PNG.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Image" Grid.Row="1" Clicked="OnInsertImageClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertImageClicked(object? sender, EventArgs e)
{
    FileResult? file = await FilePicker.PickAsync(new PickOptions
    {
        FileTypes = FilePickerFileType.Images
    });

    if (file == null)
        return;

    using Stream stream = await file.OpenReadAsync();
    await documentEditor.InsertImageAsync(stream);
}

{% endhighlight %}
{% endtabs %}

![Insert Image](images\insert-image.gif)

## Set image size, alternative text, and text wrapping

Use the [`ImageInsertOptions`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ImageInsertOptions.html) class to configure the image being inserted. It provides the following properties:

* [`Width`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ImageInsertOptions.html#Syncfusion_Maui_DocumentEditor_ImageInsertOptions_Width) – Width of the image, in points. When `null`, the image keeps its own width.
* [`Height`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ImageInsertOptions.html#Syncfusion_Maui_DocumentEditor_ImageInsertOptions_Height) – Height of the image, in points. When `null`, the image keeps its own height.
* [`AltText`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ImageInsertOptions.html#Syncfusion_Maui_DocumentEditor_ImageInsertOptions_AltText) – Alternative text of the image.
* [`WrapStyle`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ImageInsertOptions.html#Syncfusion_Maui_DocumentEditor_ImageInsertOptions_WrapStyle) – How text wraps around the image. When `null`, the editor's default wrapping is used.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

using Stream stream = await file!.OpenReadAsync();
await documentEditor.InsertImageAsync(stream, new ImageInsertOptions
{
    Width = 200,
    Height = 150,
    AltText = "Company logo",
});

{% endhighlight %}
{% endtabs %}

## Enable or disable the image resizer

Use the [`EnableImageResizer`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EnableImageResizer) property to show or hide the resize handles that users drag to resize an image. By default, `EnableImageResizer` is `true`.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         EnableImageResizer="False" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor
{
    EnableImageResizer = false
};

{% endhighlight %}
{% endtabs %}

## Check whether an image is selected

Use the [`GetSelectionContextAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetSelectionContextAsync) method to get a [`SelectionContext`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html). Its [`IsImageSelected`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html#Syncfusion_Maui_DocumentEditor_SelectionContext_IsImageSelected), [`ImageWidth`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html#Syncfusion_Maui_DocumentEditor_SelectionContext_ImageWidth), [`ImageHeight`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html#Syncfusion_Maui_DocumentEditor_SelectionContext_ImageHeight), and [`ImageAltText`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html#Syncfusion_Maui_DocumentEditor_SelectionContext_ImageAltText) properties describe the selected image. The context is built from the last state reported by the editor, so it can lag slightly behind the selection.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SelectionContext context = await documentEditor.GetSelectionContextAsync();
if (context.IsImageSelected)
{
    double width = context.ImageWidth;
    double height = context.ImageHeight;
    string altText = context.ImageAltText;
}

{% endhighlight %}
{% endtabs %}
