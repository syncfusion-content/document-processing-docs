---
title: Image Color Effects in .NET | Syncfusion
description: Learn how to apply grayscale, sepia and black and white color effects to images using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: image color effects, grayscale, sepia, black and white threshold, RecolorImage, ImageRecolorEffect
---

# Image Color Effects in .NET

Color effects change the colors of an image. The `RecolorImage` method applies a built-in effect. The black and white threshold uses the `ProcessImage` method with `ImageColorOptions`. Both return a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `RecolorImage(Stream, ImageRecolorEffect)` | Applies a built-in color effect to the image. |
| `ProcessImage(Stream, ImageProcessingOptions)` | Applies the black and white threshold when `ImageColorOptions.RecolorEffect` and `BlackAndWhiteThreshold` are set. |

## Options

### ImageRecolorEffect

| Value | Effect |
|---|---|
| `None` | No color change. |
| `Grayscale` | Converts the image to grayscale. |
| `BlackAndWhite` | Converts the image to black and white. |
| `Sepia` | Applies a sepia tone. |

### ImageColorOptions: black and white threshold

| Property | Description | Default |
|---|---|---|
| `RecolorEffect` | The color effect. Set it to `ImageRecolorEffect.BlackAndWhite` for the threshold. | Not set |
| `BlackAndWhiteThreshold` | The threshold from 0 to 255. | 128 |

## Color effects

To apply a built-in color effect, call the `RecolorImage` method with an `ImageRecolorEffect` value. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Apply the sepia color effect.
    using (Stream outputStream = processor.RecolorImage(stream, ImageRecolorEffect.Sepia))
    {
        //Save the recolored image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

## Black and white threshold

To convert an image to black and white with your own threshold, set `ImageColorOptions.RecolorEffect` and `BlackAndWhiteThreshold` and call the `ProcessImage` method. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Set the black and white effect with a threshold of 150.
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Color = new ImageColorOptions
        {
            RecolorEffect = ImageRecolorEffect.BlackAndWhite,
            BlackAndWhiteThreshold = 150
        }
    };
    //Process the image.
    using (Stream outputStream = processor.ProcessImage(stream, options))
    {
        //Save the processed image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```
