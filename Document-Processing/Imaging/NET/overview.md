---
title: Imaging Overview in .NET | Syncfusion
description: Learn how to enhance, resize, crop, recolor, adjust, watermark and redact images in .NET with the Syncfusion Imaging library.
platform: document-processing
control: Imaging
documentation: UG
keywords: image enhancement, image resizing, image cropping, image watermark, image redaction, ImagePreprocessor
---

# Imaging Overview in .NET

Syncfusion<sup>&reg;</sup> Imaging is a set of .NET libraries for processing images in code. It runs without an external image editor. Your application can enhance, resize, crop, recolor, watermark and redact images on its own.

The Imaging library is the `Syncfusion.ImagePreProcessor` package. The Syncfusion<sup>&reg;</sup> Document Processing Libraries use it to prepare images. You can also use it directly in your own .NET applications.

## When to use Imaging

Use Imaging when you need to:

* Improve scanned or low-contrast images before text recognition.
* Convert images to PNG, JPEG or WebP.
* Prepare images for display or storage: resize, rotate, flip or crop them.
* Add a text or image watermark.
* Hide sensitive areas of an image by blurring or pixelating them.

## Image Library

### What is the Image Preprocessor

The Image Preprocessor is the main class of the Image Library. The class is `ImagePreprocessor`, in the `Syncfusion.ImagePreProcessor` namespace. Each method takes an input image stream and returns a new stream with the processed image. The input stream is not disposed.

The library has two builds:

* **Base:** uses System.Drawing and runs on Windows.
* **Portable (.NET Standard):** uses SkiaSharp and runs on any platform that SkiaSharp supports.

### How to use it

**Step 1:** Install the package.

Run this command in the Package Manager Console in Visual Studio:

```powershell
Install-Package Syncfusion.ImagePreProcessor.NET
```

**Step 2:** Create an `ImagePreprocessor` and enhance an image.

The following example enhances an image and saves the result.

```csharp
//Load the input image.
FileStream docStream = new FileStream(Path.GetFullPath("Input.png"), FileMode.Open, FileAccess.Read);
//Create a new instance of the ImagePreprocessor.
ImagePreprocessor processor = new ImagePreprocessor();
//Enhance the image. The output is a PNG stream.
Stream outputStream = processor.EnhanceImage(docStream);
FileStream fileStream = new FileStream("output.png", FileMode.Create, FileAccess.Write);
outputStream.CopyTo(fileStream);
```

**Step 3:** Combine operations (optional).

Use `ProcessImage` with `ImageProcessingOptions` to run several operations in one call. Set only the options you need. See [Unified image processing](/document-processing/imaging/net/features/unified-image-processing).

## Features

The table lists the supported features. Each feature is a method on `ImagePreprocessor`. Its options are set on the class named in the last column. Each feature has a code example on its feature page.

| Feature | Method | Options and settings |
|---|---|---|
| [Enhance with defaults](/document-processing/imaging/net/features/image-enhancement) | `EnhanceImage(Stream)` | Returns a PNG stream. |
| [Enhance with output format](/document-processing/imaging/net/features/image-enhancement) | `EnhanceImage(Stream, ImageOutputFormat)` | Output format: Png, Jpeg or WebP. |
| [Enhance with options](/document-processing/imaging/net/features/image-enhancement) | `EnhanceImage(Stream, ImageEnhancementOptions)` | ToEnhanceGrayscale, ToDeskew, ToDenoise, ToEnhanceContrast, ToBinarize. |
| [Resize](/document-processing/imaging/net/features/image-resizing) | `ResizeImage` | `ImageResizeOptions`: Width, Height, MaintainAspectRatio. |
| [Rotate and flip](/document-processing/imaging/net/features/image-rotation-and-flipping) | `TransformImage` | `ImageTransformOptions`: RotationDegrees, FlipDirection (Horizontal or Vertical). |
| [Crop by rectangle](/document-processing/imaging/net/features/image-cropping) | `CropImage` | `ImageCropOptions.Rectangle` in pixels. It takes precedence over the ratio settings. |
| [Crop by preset ratio](/document-processing/imaging/net/features/image-cropping) | `CropImage` | `ImageCropOptions.Preset` (`ImageCropPreset`): Square, Ratio4x3, Ratio3x2, Ratio16x9, Ratio9x16, Ratio2x3, Ratio5x4. |
| [Crop by custom ratio](/document-processing/imaging/net/features/image-cropping) | `CropImage` | `ImageCropOptions.RatioWidth` and `RatioHeight`. |
| [Crop anchor](/document-processing/imaging/net/features/image-cropping) | `CropImage` | `ImageCropOptions.Anchor` (`ImageCropAnchor`). The default is Center. |
| [Circle crop](/document-processing/imaging/net/features/image-cropping) | `CropImage` | `ImageCropOptions.CircleCrop`. PNG keeps transparency. JPEG is flattened onto white. Quality sets the JPEG or WebP quality. |
| [Color effects](/document-processing/imaging/net/features/image-color-effects) | `RecolorImage` | `ImageRecolorEffect`: None, Grayscale, BlackAndWhite, Sepia. |
| [Black and white threshold](/document-processing/imaging/net/features/image-color-effects) | `ProcessImage` | `ImageColorOptions.BlackAndWhiteThreshold` (0 to 255, default 128). |
| [Brightness](/document-processing/imaging/net/features/image-adjustments) | `AdjustImage` | `ImageColorOptions.Brightness` (-1.0 to 1.0). |
| [Contrast](/document-processing/imaging/net/features/image-adjustments) | `AdjustImage` | `ImageColorOptions.Contrast` (0.0 to 2.0, default 1.0). |
| [Saturation](/document-processing/imaging/net/features/image-adjustments) | `AdjustImage` | `ImageColorOptions.Saturation` (0.0 to 2.0, default 1.0). |
| [Text watermark](/document-processing/imaging/net/features/image-watermarking) | `AddWatermark` | `ImageWatermarkOptions`: Text, FontFamily, FontSize (default 24), ArgbColor (default white). |
| [Image watermark](/document-processing/imaging/net/features/image-watermarking) | `AddWatermark` | `ImageWatermarkOptions.ImageStream`. It takes precedence over Text. Scale is 0.01 to 1.0 (default 0.25). |
| [Placement and style](/document-processing/imaging/net/features/image-watermarking) | `AddWatermark` | Position (`ImageWatermarkPosition`, default BottomRight), Opacity (0.0 to 1.0, default 0.5), RotationDegrees, Margin (default 10 pixels). |
| [Blur](/document-processing/imaging/net/features/image-redaction) | `RedactImage` | `ImageRedactionOptions`: Rectangles in pixels, Mode = Blur, Strength as blur sigma (12 to 50, default 18). |
| [Pixelate](/document-processing/imaging/net/features/image-redaction) | `RedactImage` | Mode = Pixelate, Strength as block size (12 to 64). |
| [Unified pipeline](/document-processing/imaging/net/features/unified-image-processing) | `ProcessImage` | `ImageProcessingOptions`: Crop, Resize, Transform, Color, Redaction, Watermark, OutputFormat, OutputQuality (0 to 100, default 90). |
