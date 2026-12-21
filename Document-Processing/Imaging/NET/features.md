---
title: Imaging features in .NET | Syncfusion
description: Learn how to enhance, resize, crop, recolor, adjust, watermark and redact images in .NET with the Syncfusion Imaging library.
platform: document-processing
control: Imaging
documentation: UG
---

# Imaging features in .NET

## Features

The table lists the supported features. Each feature is a method on `ImagePreprocessor`, and its options are set on the class named in the last column. Each feature has a code example below the table.

| Feature | Method | Options and settings |
|---|---|---|
| Enhance with defaults | `EnhanceImage(Stream)` | Returns a PNG stream. |
| Enhance with output format | `EnhanceImage(Stream, ImageOutputFormat)` | Output format: Png, Jpeg or WebP. |
| Enhance with options | `EnhanceImage(Stream, ImageEnhancementOptions)` | ToEnhanceGrayscale, ToDeskew, ToDenoise, ToEnhanceContrast, ToBinarize. |
| Resize | `ResizeImage` | `ImageResizeOptions`: Width, Height, MaintainAspectRatio. |
| Rotate and flip | `TransformImage` | `ImageTransformOptions`: RotationDegrees, FlipDirection (Horizontal or Vertical). |
| Crop by rectangle | `CropImage` | `ImageCropOptions.Rectangle` in pixels. It takes precedence over the ratio settings. |
| Crop by preset ratio | `CropImage` | `ImageCropOptions.Preset` (`ImageCropPreset`): Square, Ratio4x3, Ratio3x2, Ratio16x9, Ratio9x16, Ratio2x3, Ratio5x4. |
| Crop by custom ratio | `CropImage` | `ImageCropOptions.RatioWidth` and `RatioHeight`. |
| Crop anchor | `CropImage` | `ImageCropOptions.Anchor` (`ImageCropAnchor`). The default is Center. |
| Circle crop | `CropImage` | `ImageCropOptions.CircleCrop`. PNG keeps transparency. JPEG is flattened onto white. Quality sets the JPEG or WebP quality. |
| Color effects | `RecolorImage` | `ImageRecolorEffect`: None, Grayscale, BlackAndWhite, Sepia. |
| Black and white threshold | `ProcessImage` | `ImageColorOptions.BlackAndWhiteThreshold` (0 to 255, default 128). |
| Brightness | `AdjustImage` | `ImageColorOptions.Brightness` (-1.0 to 1.0). |
| Contrast | `AdjustImage` | `ImageColorOptions.Contrast` (0.0 to 2.0, default 1.0). |
| Saturation | `AdjustImage` | `ImageColorOptions.Saturation` (0.0 to 2.0, default 1.0). |
| Text watermark | `AddWatermark` | `ImageWatermarkOptions`: Text, FontFamily, FontSize (default 24), ArgbColor (default white). |
| Image watermark | `AddWatermark` | `ImageWatermarkOptions.ImageStream`. It takes precedence over Text. Scale is 0.01 to 1.0 (default 0.25). |
| Placement and style | `AddWatermark` | Position (`ImageWatermarkPosition`, default BottomRight), Opacity (0.0 to 1.0, default 0.5), RotationDegrees, Margin (default 10 pixels). |
| Blur | `RedactImage` | `ImageRedactionOptions`: Rectangles in pixels, Mode = Blur, Strength as blur sigma (12 to 50, default 18). |
| Pixelate | `RedactImage` | Mode = Pixelate, Strength as block size (12 to 64). |
| Unified pipeline | `ProcessImage` | `ImageProcessingOptions`: Crop, Resize, Transform, Color, Redaction, Watermark, OutputFormat, OutputQuality (0 to 100, default 90). |

## Feature examples

### Enhance with defaults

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

### Enhance with output format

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

### Enhance with options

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

### Resize Image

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

### Rotate and flip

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

### Crop by rectangle

To crop an image to a pixel rectangle, set `ImageCropOptions.Rectangle` and call the `CropImage` method. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();

    //Set the crop rectangle in pixels (x, y, width, height).
    ImageCropOptions options = new ImageCropOptions
    {
        Rectangle = new System.Drawing.Rectangle(50, 50, 400, 300)
    };

    //Crop the image.
    using (Stream outputStream = processor.CropImage(stream, options))
    {
        //Save the cropped image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

### Crop by preset ratio

To crop an image to a preset aspect ratio, set `ImageCropOptions.Preset` and call the `CropImage` method. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();

    //Crop to a 16:9 aspect ratio.
    ImageCropOptions options = new ImageCropOptions
    {
        Preset = ImageCropPreset.Ratio16x9
    };

    //Crop the image.
    using (Stream outputStream = processor.CropImage(stream, options))
    {
        //Save the cropped image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

### Crop by custom ratio

To crop an image to a custom aspect ratio, set `ImageCropOptions.RatioWidth` and `RatioHeight` and call the `CropImage` method. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();

    //Crop to a custom 7:5 aspect ratio.
    ImageCropOptions options = new ImageCropOptions
    {
        RatioWidth = 7,
        RatioHeight = 5
    };

    //Crop the image.
    using (Stream outputStream = processor.CropImage(stream, options))
    {
        //Save the cropped image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

### Crop anchor

To choose which part of the image is kept when cropping by ratio, set `ImageCropOptions.Anchor`. The default is `ImageCropAnchor.Center`. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();

    //Crop to a 1:1 square and keep the top part of the image.
    ImageCropOptions options = new ImageCropOptions
    {
        Preset = ImageCropPreset.Square,
        Anchor = ImageCropAnchor.Top
    };

    //Crop the image.
    using (Stream outputStream = processor.CropImage(stream, options))
    {
        //Save the cropped image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

### Circle crop

To crop an image into a centered circle, set `ImageCropOptions.CircleCrop` to `true`. PNG output keeps the transparent area around the circle. Refer to the following code example.

```csharp
//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the ImagePreprocessor.
    ImagePreprocessor processor = new ImagePreprocessor();

    //Crop the image into a centered circle and keep transparency.
    ImageCropOptions options = new ImageCropOptions
    {
        CircleCrop = true,
        OutputFormat = ImageOutputFormat.Png
    };

    //Crop the image.
    using (Stream outputStream = processor.CropImage(stream, options))
    {
        //Save the circle-cropped image into an output file.
        using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
        {
            outputStream.CopyTo(fileStream);
        }
    }
}
```

### Color effects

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

### Black and white threshold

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

### Brightness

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

### Contrast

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

### Saturation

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

### Text watermark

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

### Image watermark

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

### Placement and style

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

### Blur

To blur sensitive areas of an image, set the pixel rectangles in `ImageRedactionOptions.Rectangles` and call the `RedactImage` method with the Blur mode. Refer to the following code example.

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

### Pixelate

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

### Unified pipeline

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
