---
title: Unified Image Processing in .NET | Syncfusion
description: Learn how to run several image operations in one call with ImageProcessingOptions using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: unified image processing, ProcessImage, ImageProcessingOptions, image pipeline
---

# Unified Image Processing in .NET

The unified pipeline runs several image operations in one call. Set the options you need on an `ImageProcessingOptions` object and pass it to the `ProcessImage` method. The method returns a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `ProcessImage(Stream, ImageProcessingOptions)` | Runs the operations set in the options, in one call. |

## Options

### ImageProcessingOptions

| Property | Description | Default |
|---|---|---|
| `Crop` | The crop settings, of type `ImageCropOptions`. See [Image cropping](/document-processing/imaging/net/features/image-cropping). | Not set |
| `Resize` | The resize settings, of type `ImageResizeOptions`. See [Image resizing](/document-processing/imaging/net/features/image-resizing). | Not set |
| `Transform` | The rotation and flip settings, of type `ImageTransformOptions`. See [Image rotation and flipping](/document-processing/imaging/net/features/image-rotation-and-flipping). | Not set |
| `Color` | The color and adjustment settings, of type `ImageColorOptions`. See [Image color effects](/document-processing/imaging/net/features/image-color-effects) and [Image adjustments](/document-processing/imaging/net/features/image-adjustments). | Not set |
| `Redaction` | The redaction settings, of type `ImageRedactionOptions`. See [Image redaction](/document-processing/imaging/net/features/image-redaction). | Not set |
| `Watermark` | The watermark settings, of type `ImageWatermarkOptions`. See [Image watermarking](/document-processing/imaging/net/features/image-watermarking). | Not set |
| `OutputFormat` | The output format, of type `ImageOutputFormat`: Png, Jpeg or WebP. | Not set |
| `OutputQuality` | The output quality from 0 to 100. | 90 |

Set only the options that you need. The other settings are skipped.

## Unified pipeline

To run several operations in one call, set the options you need on an `ImageProcessingOptions` object and call the `ProcessImage` method. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Resize the image, adjust its brightness and save it as JPEG.
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Resize = new ImageResizeOptions { Width = 800, Height = 600, MaintainAspectRatio = true },
        Color = new ImageColorOptions { Brightness = 0.1f },
        OutputFormat = ImageOutputFormat.Jpeg,
        OutputQuality = 90
    };
    //Process the image.
    using (Stream outputStream = processor.ProcessImage(stream, options))
    {
        //Save the processed image into an output file.
        using (FileStream fileStream = new FileStream("Output.jpeg", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```
