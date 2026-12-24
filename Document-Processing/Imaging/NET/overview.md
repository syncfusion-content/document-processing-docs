---
title: Imaging Overview in .NET | Syncfusion
description: Learn how to enhance, resize, crop, recolor, adjust colors, add watermarks, and redact images in .NET using the Syncfusion Imaging library.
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
* Blur or pixelate specific regions of an image to obscure sensitive information.

## Image Preprocessor

The `ImagePreprocessor` class, available in the `Syncfusion.ImagePreProcessor` namespace, provides methods for enhancing and editing images. These methods accept an input image stream and return a stream containing the processed image. The input stream remains open after processing and must be disposed of by the application when no longer needed.

