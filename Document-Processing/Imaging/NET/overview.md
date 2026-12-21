---
title: Imaging Overview in .NET | Syncfusion
description: Learn how to enhance, resize, crop, recolor, adjust, watermark and redact images in .NET with the Syncfusion Imaging library.
platform: document-processing
control: Imaging
documentation: UG
keywords: image enhancement, image resizing, image cropping, image watermark, image redaction, ImagePreprocessor
---

# Imaging Overview in .NET

Syncfusion<sup>&reg;</sup> Imaging is a .NET library for processing images in code, without an external image editor. Use it to enhance, resize, crop, recolor, watermark, and redact images in your application.

The library is distributed in the `Syncfusion.ImagePreProcessor` NuGet package and provides the `ImagePreprocessor` class. Syncfusion Document Processing Libraries use it to prepare images, and you can also use it directly in your .NET applications.

## When to use Imaging

Use Imaging when you need to:

* Improve scanned or low-contrast images before text recognition.
* Choose PNG, JPEG, or WebP as the output format when enhancing or processing images.
* Prepare images for display or storage by resizing, rotating, flipping, or cropping them.
* Add a text or image watermark.
* Obscure image regions by blurring or pixelating them.

## Image Preprocessor

### What is the Image Preprocessor?

`ImagePreprocessor`, in the `Syncfusion.ImagePreProcessor` namespace, provides the image-processing methods. These methods accept an input image stream and return a stream containing the processed image. The library leaves the input stream open, so dispose streams in your application when you no longer need them.

The package provides two builds:

* **Base:** Uses System.Drawing and runs on Windows.
* **Portable (.NET Standard):** Uses SkiaSharp and runs on platforms supported by SkiaSharp.

Choose the build that is compatible with your target platform.

### Get started

**Step 1:** Install the `Syncfusion.ImagePreProcessor.NET` package from the Package Manager Console in Visual Studio:

```powershell
Install-Package Syncfusion.ImagePreProcessor.NET
```

**Step 2:** Import the required namespaces, create an `ImagePreprocessor`, and enhance an image.

The following example opens an image, enhances it, and saves the output as a PNG file. The `using` statements dispose of the input and output streams after processing.

```csharp
using System.IO;
using Syncfusion.ImagePreProcessor;

ImagePreprocessor processor = new ImagePreprocessor();

using (FileStream inputStream = File.OpenRead("Input.png"))
using (Stream outputStream = processor.EnhanceImage(inputStream))
using (FileStream outputFileStream = File.Create("Output.png"))
{
    outputStream.CopyTo(outputFileStream);
}
```

**Step 3:** Combine operations (optional).

Use `ProcessImage` with `ImageProcessingOptions` to run several operations in one call. Set only the options you need. For an example, see [Unified image processing](/document-processing/imaging/net/features/unified-image-processing).

## Features

The table lists the supported features and their `ImagePreprocessor` methods. The final column lists the corresponding options and settings. Each feature page includes a code example.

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
