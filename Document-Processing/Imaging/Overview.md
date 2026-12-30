---
title: Imaging Overview | Syncfusion
description: Learn how Syncfusion Imaging processes images with enhancement, editing, watermarking, and redaction features.
platform: document-processing
control: Imaging
documentation: UG
---

# Syncfusion Imaging Overview

Syncfusion Imaging provides image-processing features for .NET applications. Use the `Syncfusion.ImagePreProcessor` library to enhance and edit images in code, without requiring an external image editor.

The library can improve scanned images, resize and crop pictures, adjust color, add watermarks, and redact sensitive regions. It also provides a unified processing API for applying multiple operations to an image.

## Imaging Workflow

The image-processing workflow consists of these steps:

1. **Provide an image** as an input stream.
2. **Choose an operation**, such as enhancement, resizing, cropping, color adjustment, watermarking, or redaction.
3. **Configure the operation** with its options, or combine multiple operations with `ImageProcessingOptions`.
4. **Process the image** with `ImagePreprocessor`.
5. **Save or use the output stream** in your application.

## Key Capabilities

- Enhance scanned images with grayscale enhancement, deserving, denoting, contrast enhancement, and binarization.
- Resize, rotate, flip, and crop images, including circle crops and preset or custom aspect ratios.
- Apply grayscale, black-and-white, and sepia effects, and adjust brightness, contrast, and saturation.
- Add text or image watermarks with configurable placement and appearance.
- Redact image regions by blurring or pixelating them.
- Process multiple image operations in one call and choose supported output formats.

## Get Started

Explore the [.NET Imaging overview](/document-processing/imaging/net/overview) to install the package and process an image. For API examples, see [Imaging features in .NET](/document-processing/imaging/net/features).
