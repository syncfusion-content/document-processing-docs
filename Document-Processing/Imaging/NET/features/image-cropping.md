---
title: Image Cropping in .NET | Syncfusion
description: Learn how to crop images by rectangle, preset ratio, custom ratio, anchor and circle using the Syncfusion Imaging library in .NET.
platform: document-processing
control: Imaging
documentation: UG
keywords: image cropping, crop image, aspect ratio, circle crop, ImageCropOptions
---

# Image Cropping in .NET

Image cropping keeps one part of an image and removes the rest. The `CropImage` method of the `ImagePreprocessor` class crops by a pixel rectangle or by an aspect ratio. It returns a new image stream. The input stream is not disposed.

## Methods

| Method | Description |
|---|---|
| `CropImage(Stream, ImageCropOptions)` | Crops the image as set in the options. |

## Options

### ImageCropOptions

| Property | Description | Default |
|---|---|---|
| `Rectangle` | The crop rectangle in pixels (x, y, width, height). It takes precedence over the ratio settings. | Not set |
| `Preset` | A preset aspect ratio of type `ImageCropPreset`. | Not set |
| `RatioWidth` | The width part of a custom aspect ratio. | Not set |
| `RatioHeight` | The height part of a custom aspect ratio. | Not set |
| `Anchor` | The part of the image that is kept when cropping by ratio, of type `ImageCropAnchor`. | `Center` |
| `CircleCrop` | Crops the image into a centered circle. | `false` |
| `OutputFormat` | The output format, of type `ImageOutputFormat`. | Not set |
| `Quality` | The JPEG or WebP quality. | Not set |

### ImageCropPreset

| Value | Aspect ratio |
|---|---|
| `Square` | 1:1 |
| `Ratio4x3` | 4:3 |
| `Ratio3x2` | 3:2 |
| `Ratio16x9` | 16:9 |
| `Ratio9x16` | 9:16 |
| `Ratio2x3` | 2:3 |
| `Ratio5x4` | 5:4 |

### ImageCropAnchor

The anchor sets the part of the image that is kept. The default is `Center`.

## Crop by rectangle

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

## Crop by preset ratio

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

## Crop by custom ratio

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

## Crop anchor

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

## Circle crop

To crop an image into a centered circle, set `ImageCropOptions.CircleCrop` to `true`. PNG output keeps the transparent area around the circle. JPEG output is flattened onto white. Refer to the following code example.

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
