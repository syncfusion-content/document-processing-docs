---
title: Image Resizing in .NET | Syncfusion
description: Learn how to resize images to set dimensions, with or without keeping the aspect ratio, using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: image resizing, resize image, aspect ratio, ImageResizeOptions
---

# Image Resizing in .NET

Image resizing changes the width and height of an image. Use it to prepare images for display or storage. The `ResizeImage` method of the `ImagePreprocessor` class returns a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `ResizeImage(Stream, ImageResizeOptions)` | Resizes the image to the width and height in the options. |

## Options

### ImageResizeOptions

| Property | Description | Default |
|---|---|---|
| `Width` | The output width in pixels. | Not set |
| `Height` | The output height in pixels. | Not set |
| `MaintainAspectRatio` | Keeps the width-to-height ratio of the image when resizing. | Not set |

## Resize Image

To resize an image to the specified dimensions using the `ResizeImage` method of the `ImagePreprocessor` class, refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Set the image resize options.
    ImageResizeOptions options = new ImageResizeOptions
    {
        Width = 800,
        Height = 600,
        MaintainAspectRatio = false
    };
    //Resize the image to the specified dimensions.
    using (Stream outputStream = processor.ResizeImage(stream, options))
    {
        //Save the resized image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```
