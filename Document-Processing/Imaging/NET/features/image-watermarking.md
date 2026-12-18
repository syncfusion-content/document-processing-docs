---
title: Image Watermarking in .NET | Syncfusion
description: Learn how to add text and image watermarks, and set their placement and style, using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: image watermark, text watermark, logo watermark, watermark position, AddWatermark, ImageWatermarkOptions
---

# Image Watermarking in .NET

A watermark adds text or a logo over an image. The `AddWatermark` method of the `ImagePreprocessor` class adds the watermark and returns a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `AddWatermark(Stream, ImageWatermarkOptions)` | Adds a text or image watermark to the image. |

## Options

### ImageWatermarkOptions

| Property | Description | Default |
|---|---|---|
| `Text` | The watermark text. | Not set |
| `FontFamily` | The font family of the text. | Not set |
| `FontSize` | The font size of the text. | 24 |
| `ArgbColor` | The text color as an ARGB value. | White |
| `ImageStream` | The image stream of the watermark, such as a logo. It takes precedence over `Text`. | Not set |
| `Scale` | The width of the image watermark as a fraction of the image width. Range 0.01 to 1.0. | 0.25 |
| `Position` | The watermark position, of type `ImageWatermarkPosition`. | `BottomRight` |
| `Opacity` | The opacity of the watermark. Range 0.0 to 1.0. | 0.5 |
| `RotationDegrees` | The rotation of the watermark in degrees. | Not set |
| `Margin` | The space between the watermark and the image edge, in pixels. | 10 |

## Text watermark

To add a text watermark, set `ImageWatermarkOptions.Text` and call the `AddWatermark` method of the `ImagePreprocessor` class. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Set the text watermark options.
    ImageWatermarkOptions options = new ImageWatermarkOptions
    {
        Text = "CONFIDENTIAL",
        FontSize = 32,
        ArgbColor = unchecked((int)0xFF1F3864)
    };
    //Add the watermark to the image.
    using (Stream outputStream = processor.AddWatermark(stream, options))
    {
        //Save the watermarked image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

## Image watermark

To add an image watermark, such as a logo, set `ImageWatermarkOptions.ImageStream` and call the `AddWatermark` method. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
using (FileStream logo = new FileStream("Logo.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Set the image watermark options. The logo is scaled to 20% of the image width.
    ImageWatermarkOptions options = new ImageWatermarkOptions
    {
        ImageStream = logo,
        Scale = 0.2f
    };
    //Add the watermark to the image.
    using (Stream outputStream = processor.AddWatermark(stream, options))
    {
        //Save the watermarked image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

## Placement and style

To place a watermark and set its style, set `Position`, `Opacity`, `RotationDegrees` and `Margin` on the `ImageWatermarkOptions` object. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Place the watermark at the top left, rotated and semi-transparent.
    ImageWatermarkOptions options = new ImageWatermarkOptions
    {
        Text = "DRAFT",
        Position = ImageWatermarkPosition.TopLeft,
        Opacity = 0.3f,
        RotationDegrees = 45,
        Margin = 20
    };
    //Add the watermark to the image.
    using (Stream outputStream = processor.AddWatermark(stream, options))
    {
        //Save the watermarked image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```
