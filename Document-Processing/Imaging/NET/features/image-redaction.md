---
title: Image Redaction in .NET | Syncfusion
description: Learn how to blur or pixelate sensitive areas of images using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: image redaction, blur image, pixelate image, hide sensitive data, RedactImage, ImageRedactionOptions
---

# Image Redaction in .NET

Image redaction hides sensitive areas of an image. The `RedactImage` method of the `ImagePreprocessor` class blurs or pixelates the rectangles that you set. It returns a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `RedactImage(Stream, ImageRedactionOptions)` | Blurs or pixelates the rectangles in the options. |

## Options

### ImageRedactionOptions

| Property | Description | Range | Default |
|---|---|---|---|
| `Rectangles` | The areas to redact, as rectangles in pixels. | Not set | Not set |
| `Mode` | The redaction mode, of type `ImageRedactionMode`: `Blur` or `Pixelate`. | Not set | Not set |
| `Strength` | For `Blur`, the blur sigma. For `Pixelate`, the block size. | Blur: 12 to 50. Pixelate: 12 to 64. | Blur: 18 |

## Blur

To blur sensitive areas of an image, set the pixel rectangles in `ImageRedactionOptions.Rectangles` and call the `RedactImage` method with the `Blur` mode. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Set the area to blur and the blur strength.
    ImageRedactionOptions options = new ImageRedactionOptions
    {
        Rectangles = new System.Drawing.Rectangle[]
        {
            new System.Drawing.Rectangle(100, 120, 300, 80)
        },
        Mode = ImageRedactionMode.Blur,
        Strength = 18
    };
    //Redact the image.
    using (Stream outputStream = processor.RedactImage(stream, options))
    {
        //Save the redacted image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

## Pixelate

To pixelate sensitive areas of an image, set `ImageRedactionOptions.Mode` to `Pixelate` and set the block size in `Strength`. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();
    //Set the area to pixelate and the block size.
    ImageRedactionOptions options = new ImageRedactionOptions
    {
        Rectangles = new System.Drawing.Rectangle[]
        {
            new System.Drawing.Rectangle(100, 120, 300, 80)
        },
        Mode = ImageRedactionMode.Pixelate,
        Strength = 16
    };
    //Redact the image.
    using (Stream outputStream = processor.RedactImage(stream, options))
    {
        //Save the redacted image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```
