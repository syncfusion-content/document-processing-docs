---
title: Image Editing and Enhancement in .NET | Syncfusion
description: Learn how to enhance and edit images in .NET with ImagePreprocessor, including resizing, cropping, color adjustments, watermarking, and redaction.
platform: document-processing
control: Imaging
documentation: UG
---

# Image Editing and Enhancement in .NET

The `ImagePreprocessor` class provides methods to enhance and edit images in .NET. Use the `EnhanceImage` method to improve image quality or the `ProcessImage` method to perform operations such as resizing, cropping, rotation, color adjustments, watermarking, and redaction.

N> Install the `Syncfusion.ImagePreProcessor` NuGet package and add `using Syncfusion.ImagePreProcessor;` to access these APIs. The examples also use types from `System.IO`. For installation steps and platform-specific package guidance, see the [Imaging Overview in .NET](overview.md).

## Image Enhancement

### Enhance an Image with Default Filters

Call the `EnhanceImage` method with an image stream to apply the default filters. The method returns a PNG stream, as shown in the following example.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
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
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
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
{% endhighlight %}

{% endtabs %}

### Specify the Output Image Format

To choose the output format, pass an `ImageOutputFormat` value to the `EnhanceImage` method. The following example encodes the enhanced image as JPEG.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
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
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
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
{% endhighlight %}

{% endtabs %}

### Configure Image Enhancement Options

To select the enhancement filters, set the corresponding properties on an `ImageEnhancementOptions` object and pass it to the `EnhanceImage` method. The following example shows how to configure the available filters.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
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
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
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
{% endhighlight %}

{% endtabs %}

## Image Processing

To edit an image, call the `ProcessImage` method with an `ImageProcessingOptions` object. Set options only for the operations you need and leave the other options unset. The method returns a new output stream and does not dispose the input stream. The examples use `using` statements to dispose of the input and output streams after processing.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Load the input file.
FileStream docStream = new FileStream("Input.png", FileMode.Open, FileAccess.Read);
//Create a new instance for the ImagePreprocessor
ImagePreprocessor processor = new ImagePreprocessor();
Stream outputStream = processor.ProcessImage(docStream, options);
FileStream fileStream = new FileStream("output.png", FileMode.Create, FileAccess.Write);
outputStream.CopyTo(fileStream);
fileStream.Close();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Load the input file.
FileStream docStream = new FileStream("Input.png", FileMode.Open, FileAccess.Read);
//Create a new instance for the ImagePreprocessor
ImagePreprocessor processor = new ImagePreprocessor();
Stream outputStream = processor.ProcessImage(docStream, options);
FileStream fileStream = new FileStream("output.png", FileMode.Create, FileAccess.Write);
outputStream.CopyTo(fileStream);
fileStream.Close();

{% endhighlight %}

{% endtabs %}

### Image Processing Features

When you set multiple options, `ProcessImage` applies them in the following order. Each operation uses the result of the preceding operation:

1. Crop
2. Resize
3. Rotate and flip (`Transform`)
4. Recolor, brightness, contrast, and saturation (`Color`)
5. Redact
6. Watermark
7. Output encoding (format and quality)

If `OutputFormat` is not set, the output is PNG. Set it to `Png`, `Jpeg`, or `WebP` to choose another format. `OutputQuality` ranges from 0 to 100, defaults to 90, and applies to JPEG and WebP.

### Crop an Image Using a Preset Aspect Ratio

To crop an image to a predefined aspect ratio, set the `ImageCropOptions.Preset` property to the desired `ImageCropPreset` value. Available presets include `Square`, `Ratio4x3`, `Ratio3x2`, `Ratio16x9`, `Ratio9x16`, `Ratio2x3`, and `Ratio5x4`. The following example demonstrates how to crop an image to a 16:9 aspect ratio.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions
        {
            Preset = ImageCropPreset.Ratio16x9,
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions
        {
            Preset = ImageCropPreset.Ratio16x9,
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Crop an Image Using a Custom Aspect Ratio

To crop an image to a custom aspect ratio, set `RatioWidth` and `RatioHeight`. Use `Anchor` to choose which part of the image to keep.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions
        {
            RatioWidth = 5,
            RatioHeight = 4,
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions
        {
            RatioWidth = 5,
            RatioHeight = 4,
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Crop an Image Using Custom Bounds

To crop a specific region of an image, set the `CropBounds` property in `ImageCropOptions` using a `Rectangle` that specifies the X and Y coordinates, width, and height in pixels. The crop bounds must lie fully within the image boundaries.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions
        {
            CropBounds = new Rectangle(50, 20, 400, 300)
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions
        {
            CropBounds = new Rectangle(50, 20, 400, 300)
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Crop an Image to a Shape

To crop an image into a predefined shape, set the `ImageCropOptions.Preset` property to the desired `ImageCropPreset` value. Supported shapes include Circle, Hexagon, Triangle, Pentagon, Octagon, Star5, and more. The following example demonstrates how to crop an image into a circle.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions
        {
            Preset = ImageCropPreset.Circle
        },
        OutputFormat = ImageOutputFormat.Png
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions
        {
            Preset = ImageCropPreset.Circle
        },
        OutputFormat = ImageOutputFormat.Png
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Resize an Image

To resize an image, set `ImageProcessingOptions.Resize`. The `Width` and `Height` properties specify the target dimensions in pixels. When `MaintainAspectRatio` is `true`, the image fits within those dimensions without changing its proportions. When it is `false`, the image is stretched to the exact dimensions.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Resize = new ImageResizeOptions
        {
            Width = 800,
            Height = 600,
            MaintainAspectRatio = true
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Resize = new ImageResizeOptions
        {
            Width = 800,
            Height = 600,
            MaintainAspectRatio = true
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Rotate and Flip an Image

To rotate or flip an image, set `ImageProcessingOptions.Transform`. You can set both `RotationAngle` and `FlipDirection`; the method applies the rotation before the flip. The canvas expands to fit the rotated image.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Transform = new ImageTransformOptions
        {
            RotationAngle = 90,
            FlipDirection = ImageFlipDirection.Horizontal
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Transform = new ImageTransformOptions
        {
            RotationAngle = 90,
            FlipDirection = ImageFlipDirection.Horizontal
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Apply a Recolor Effect

To apply a built-in color effect, set `ImageColorOptions.RecolorEffect`. The supported effects are `None`, `Grayscale`, `BlackAndWhite`, and `Sepia`.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Color = new ImageColorOptions
        {
            RecolorEffect = ImageRecolorEffect.Grayscale
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Color = new ImageColorOptions
        {
            RecolorEffect = ImageRecolorEffect.Grayscale
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Adjust Brightness, Contrast, Saturation and Sharpness

To adjust an image's brightness, contrast, or saturation, set `Brightness` to a value from -1.0 to 1.0 (default 0), and set `Contrast` and `Saturation` to values from 0.0 to 2.0 (default 1.0). On Windows, you can also use the `Sharpness` property to adjust image sharpness. Values outside the supported ranges cause the method to throw an ArgumentOutOfRangeException.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Color = new ImageColorOptions
        {
            Brightness = 0.2f,
            Contrast = 1.3f,
            Saturation = 0.8f
			Sharpness = 1,
			ErodeIterations = 1,
			DilateIterations = 1
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Color = new ImageColorOptions
        {
            Brightness = 0.2f,
            Contrast = 1.3f,
            Saturation = 0.8f
			Sharpness = 1,
			ErodeIterations = 1,
			DilateIterations = 1

        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Add a Text Watermark

To add a text watermark, set the `Text` property of `ImageWatermarkOptions` and configure its style and position. The default position is `BottomRight`. Set `Opacity` from 0.0 (invisible) to 1.0 (fully opaque).

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Watermark = new ImageWatermarkOptions
        {
            Text = "CONFIDENTIAL",
            Position = ImageWatermarkPosition.Center,
            FontSize = 48,
            Opacity = 0.4f
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Watermark = new ImageWatermarkOptions
        {
            Text = "CONFIDENTIAL",
            Position = ImageWatermarkPosition.Center,
            FontSize = 48,
            Opacity = 0.4f
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Add an Image Watermark

To use an image, such as a logo, as a watermark, set `ImageWatermarkOptions.ImageStream`. The library does not dispose of the input or logo stream, so keep both streams open until processing is complete and dispose of them afterward.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
using (FileStream logo = new FileStream("Logo.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Watermark = new ImageWatermarkOptions
        {
            ImageStream = logo,
            Position = ImageWatermarkPosition.BottomRight,
            Scale = 0.15f,
            Opacity = 0.8f
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
using (FileStream logo = new FileStream("Logo.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Watermark = new ImageWatermarkOptions
        {
            ImageStream = logo,
            Position = ImageWatermarkPosition.BottomRight,
            Scale = 0.15f,
            Opacity = 0.8f
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Redact Sensitive Areas

To redact sensitive areas, set `ImageProcessingOptions.Redaction` and specify the areas in `ImageRedactionOptions.Rectangles` using pixel coordinates. Each rectangle must lie fully inside the image. The `Mode` property supports `Solid`, `Blur`, and `Pixelate`; `Solid` is the default mode and fills the specified areas.

N> **Caution:** Blurring and pixelation may obscure sensitive content, but they may not securely remove it. Do not rely on these effects to protect information that must be permanently removed.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Redaction = new ImageRedactionOptions
        {
            Rectangles = new System.Drawing.Rectangle[]
            {
                new System.Drawing.Rectangle(120, 80, 300, 40),
                new System.Drawing.Rectangle(120, 200, 300, 40)
            },
            Mode = ImageRedactionMode.Solid,  
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Redaction = new ImageRedactionOptions
        {
            Rectangles = new System.Drawing.Rectangle[]
            {
                new System.Drawing.Rectangle(120, 80, 300, 40),
                new System.Drawing.Rectangle(120, 200, 300, 40)
            },
            Mode = ImageRedactionMode.Solid,
        }
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.png", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}

### Combine Multiple Image Operations

To apply multiple operations in one call, set them on the same `ImageProcessingOptions` object. The following example crops the image to a 4:3 ratio, resizes it to fit within 800 x 600 pixels, increases its contrast, adds a watermark, and saves the result as a JPEG image at quality 85.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions { Preset = ImageCropPreset.Ratio4x3 },
        Resize = new ImageResizeOptions { Width = 800, Height = 600, MaintainAspectRatio = true },
        Color = new ImageColorOptions { Contrast = 1.2f },
        Watermark = new ImageWatermarkOptions
        {
            Text = "DRAFT",
            Position = ImageWatermarkPosition.BottomRight
        },
        OutputFormat = ImageOutputFormat.Jpeg,
        OutputQuality = 85
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.jpg", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    ImagePreprocessor processor = new ImagePreprocessor();
    ImageProcessingOptions options = new ImageProcessingOptions
    {
        Crop = new ImageCropOptions { Preset = ImageCropPreset.Ratio4x3 },
        Resize = new ImageResizeOptions { Width = 800, Height = 600, MaintainAspectRatio = true },
        Color = new ImageColorOptions { Contrast = 1.2f },
        Watermark = new ImageWatermarkOptions
        {
            Text = "DRAFT",
            Position = ImageWatermarkPosition.BottomRight
        },
        OutputFormat = ImageOutputFormat.Jpeg,
        OutputQuality = 85
    };

    using (Stream outputStream = processor.ProcessImage(stream, options))
    using (FileStream fileStream = new FileStream("Output.jpg", FileMode.Create, FileAccess.Write))
    {
        outputStream.CopyTo(fileStream);
    }
}
{% endhighlight %}

{% endtabs %}
