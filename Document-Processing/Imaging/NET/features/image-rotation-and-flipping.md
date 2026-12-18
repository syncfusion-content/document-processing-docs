---
title: Image Rotation and Flipping in .NET | Syncfusion
description: Learn how to rotate and flip images by degrees and direction using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: image rotation, image flip, rotate image, flip image, ImageTransformOptions
---

# Image Rotation and Flipping in .NET

Image rotation turns an image by a set number of degrees. Image flipping mirrors it horizontally or vertically. The `TransformImage` method of the `ImagePreprocessor` class applies both operations and returns a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `TransformImage(Stream, ImageTransformOptions)` | Rotates and flips the image as set in the options. |

## Options

### ImageTransformOptions

| Property | Description | Default |
|---|---|---|
| `RotationDegrees` | The rotation angle in degrees. | Not set |
| `FlipDirection` | The flip direction: `ImageFlipDirection.Horizontal` or `ImageFlipDirection.Vertical`. | Not set |

## Rotate and flip

To rotate or flip an image, set the `ImageTransformOptions` and call the `TransformImage` method of the `ImagePreprocessor` class. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Rotate the image by 90 degrees and flip it horizontally.
    ImageTransformOptions options = new ImageTransformOptions
    {
        RotationDegrees = 90,
        FlipDirection = ImageFlipDirection.Horizontal
    };
    //Transform the image.
    using (Stream outputStream = processor.TransformImage(stream, options))
    {
        //Save the transformed image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```
