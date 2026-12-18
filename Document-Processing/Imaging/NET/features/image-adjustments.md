---
title: Image Adjustments in .NET | Syncfusion
description: Learn how to change the brightness, contrast and saturation of images using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: image brightness, image contrast, image saturation, AdjustImage, ImageColorOptions
---

# Image Adjustments in .NET

Image adjustments change the brightness, contrast and color saturation of an image. The `AdjustImage` method of the `ImagePreprocessor` class applies the values in `ImageColorOptions`. It returns a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `AdjustImage(Stream, ImageColorOptions)` | Adjusts the brightness, contrast and saturation of the image. |

## Options

### ImageColorOptions

| Property | Description | Range | Default |
|---|---|---|---|
| `Brightness` | Changes the brightness. | -1.0 to 1.0 | Not set |
| `Contrast` | Changes the contrast. A value of 1.0 leaves the contrast unchanged. | 0.0 to 2.0 | 1.0 |
| `Saturation` | Changes the color saturation. A value of 1.0 leaves the saturation unchanged. | 0.0 to 2.0 | 1.0 |

## Brightness

To change the brightness of an image, set `ImageColorOptions.Brightness` and call the `AdjustImage` method. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Increase the brightness by 0.2.
    ImageColorOptions options = new ImageColorOptions
    {
        Brightness = 0.2f
    };
    //Adjust the image.
    using (Stream outputStream = processor.AdjustImage(stream, options))
    {
        //Save the adjusted image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

## Contrast

To change the contrast of an image, set `ImageColorOptions.Contrast` and call the `AdjustImage` method. A value of 1.0 leaves the contrast unchanged. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Increase the contrast.
    ImageColorOptions options = new ImageColorOptions
    {
        Contrast = 1.5f
    };
    //Adjust the image.
    using (Stream outputStream = processor.AdjustImage(stream, options))
    {
        //Save the adjusted image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

## Saturation

To change the color saturation of an image, set `ImageColorOptions.Saturation` and call the `AdjustImage` method. A value of 1.0 leaves the saturation unchanged. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Reduce the color saturation by half.
    ImageColorOptions options = new ImageColorOptions
    {
        Saturation = 0.5f
    };
    //Adjust the image.
    using (Stream outputStream = processor.AdjustImage(stream, options))
    {
        //Save the adjusted image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```
