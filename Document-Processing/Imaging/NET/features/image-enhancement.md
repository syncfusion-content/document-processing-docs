---
title: Image Enhancement in .NET | Syncfusion
description: Learn how to enhance images with default filters, a chosen output format or selected enhancement options using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: image enhancement, grayscale, deskew, denoise, binarize, contrast, ImageEnhancementOptions
---

# Image Enhancement in .NET

Image enhancement improves scanned or low-contrast images before text recognition. The `EnhanceImage` methods of the `ImagePreprocessor` class apply the enhancement filters and return a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `EnhanceImage(Stream)` | Enhances the image with the default filters. Returns a PNG stream. |
| `EnhanceImage(Stream, ImageOutputFormat)` | Enhances the image and encodes it in the chosen format. |
| `EnhanceImage(Stream, ImageEnhancementOptions)` | Enhances the image with the filters that the options turn on. |

## Options

### ImageOutputFormat

| Value | Output |
|---|---|
| `Png` | PNG image. |
| `Jpeg` | JPEG image. |
| `WebP` | WebP image. |

### ImageEnhancementOptions

| Property | Description | Default |
|---|---|---|
| `ToEnhanceGrayscale` | Converts the image to grayscale. | Not set |
| `ToDeskew` | Straightens a skewed image. | Not set |
| `ToDenoise` | Removes image noise. | Not set |
| `ToEnhanceContrast` | Improves the contrast. | Not set |
| `ToBinarize` | Converts the image to black and white. | Not set |

## Enhance with defaults

To enhance an image with the default filters, call the `EnhanceImage` method of the `ImagePreprocessor` class. The output is a PNG stream. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Enhance the image with the default filters.
    using (Stream outputStream = processor.EnhanceImage(stream))
    {
        //Save the enhanced image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

## Enhance with output format

To enhance an image and save it in a chosen format, call the `EnhanceImage` method with an `ImageOutputFormat` value. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Enhance the image and encode it as JPEG.
    using (Stream outputStream = processor.EnhanceImage(stream, ImageOutputFormat.Jpeg))
    {
        //Save the enhanced image into an output file.
        using (FileStream fileStream = new FileStream("Output.jpg", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

## Enhance with options

To choose which enhancement filters run, set the properties of an `ImageEnhancementOptions` object and pass it to the `EnhanceImage` method. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Set the enhancement options.
    ImageEnhancementOptions options = new ImageEnhancementOptions
    {
        ToEnhanceGrayscale = true,
        ToDeskew = true,
        ToDenoise = true,
        ToEnhanceContrast = true,
        ToBinarize = false
    };
    //Enhance the image with the selected filters.
    using (Stream outputStream = processor.EnhanceImage(stream, options))
    {
        //Save the enhanced image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```
