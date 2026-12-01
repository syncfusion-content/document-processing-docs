---
title: PDF Images in JavaScript PDF | Syncfusion
canonical_url: https://www.syncfusion.com/document-sdk/javascript-pdf-library
description: Add, insert, and customize JPEG, PNG, BMP, GIF, ICO, TIFF, and WMF images in PDF documents using the Syncfusion JavaScript PDF Library.
platform: document-processing
control: PDF
documentation: UG
---

# PDF Images in JavaScript PDF

Syncfusion's [JavaScript PDF library](https://www.syncfusion.com/document-sdk/javascript-pdf-library) supports adding **JPEG**, **PNG**, **BMP**, **GIF**, **ICO**, **TIFF**, and **WMF** images to PDF documents.

Images are represented by the abstract [PdfImage](https://ej2.syncfusion.com/documentation/api/pdf/pdfimage) base class. The [PdfBitmap](https://ej2.syncfusion.com/documentation/api/pdf/pdfbitmap) class extends `PdfImage` to load images from a Base64 string or `Uint8Array`. For multi-frame TIFF images, use the `PdfTiffImage` class, which extends `PdfBitmap` with frame selection and frame count properties.

## Supported Image Formats

The following table lists the image formats supported by `PdfBitmap` and `PdfTiffImage`:

| Format | Class | Input Type | Notes |
| --- | --- | --- | --- |
| JPEG | `PdfBitmap` | Base64 string or `Uint8Array` | Supports EXIF orientation (values 1–8). |
| PNG | `PdfBitmap` | Base64 string or `Uint8Array` | Preserves transparency and indexed color palettes. |
| BMP | `PdfBitmap` | Base64 string or `Uint8Array` | Supports uncompressed BMP images. |
| GIF | `PdfBitmap` | Base64 string or `Uint8Array` | Preserves transparency; loads the first frame. |
| ICO | `PdfBitmap` | Base64 string or `Uint8Array` | Supports standard and PNG-backed icon entries. |
| TIFF | `PdfBitmap`, `PdfTiffImage` | Base64 string or `Uint8Array` | Supports single-frame and multi-frame TIFF images. |
| WMF | `PdfBitmap` | Base64 string or `Uint8Array` | Drawn as vector graphics when passed to `PdfGraphics.drawImage`. |

> **Note:** EMF (Enhanced Metafile) is not supported. Passing an unsupported format throws an error.

## Adding an Image to a PDF Document

The following example demonstrates how to add an image to a new PDF document using the [PdfBitmap](https://ej2.syncfusion.com/documentation/api/pdf/pdfbitmap) class and the [draw](https://ej2.syncfusion.com/documentation/api/pdf/pdfimage#draw) method of the [PdfImage](https://ej2.syncfusion.com/documentation/api/pdf/pdfimage) class. You can load the image from a Base64 string or a `Uint8Array`.

To draw the image at a specific size, use the [drawImage](https://ej2.syncfusion.com/documentation/api/pdf/pdfgraphics#drawimage) method of [PdfGraphics](https://ej2.syncfusion.com/documentation/api/pdf/pdfgraphics) with a `Rectangle` (`{ x, y, width, height }`). If you pass a `Point` (`{ x, y }`) or call `image.draw(graphics, location)`, the library draws the image at its original dimensions.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { PdfDocument, PdfPage, PdfImage, PdfGraphics, PdfBitmap } from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Add a page
let page: PdfPage = document.addPage();
// Get graphics from the page
let graphics: PdfGraphics = page.graphics;
// Load the image (Base64 string or Uint8Array)
let image: PdfImage = new PdfBitmap('/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z');
// Draw the image at its original size
image.draw(graphics, { x: 10, y: 10 });
// Or draw the image scaled to specific bounds
graphics.drawImage(image, { x: 10, y: 150, width: 200, height: 100 });
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Add a page
var page = document.addPage();
// Get graphics from the page
var graphics = page.graphics;
// Load the image (Base64 string or Uint8Array)
var image = new ej.pdf.PdfBitmap('/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z');
// Draw the image at its original size
image.draw(graphics, { x: 10, y: 10 });
// Or draw the image scaled to specific bounds
graphics.drawImage(image, { x: 10, y: 150, width: 200, height: 100 });
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% endtabs %}

## Inserting an Image in an Existing Document

The following example demonstrates how to insert an image into an existing PDF document using the [PdfBitmap](https://ej2.syncfusion.com/documentation/api/pdf/pdfbitmap) class and the [draw](https://ej2.syncfusion.com/documentation/api/pdf/pdfimage#draw) method of the [PdfImage](https://ej2.syncfusion.com/documentation/api/pdf/pdfimage) class.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { PdfDocument, PdfPage, PdfGraphics, PdfImage, PdfBitmap } from '@syncfusion/ej2-pdf';

// Load an existing PDF document
let document: PdfDocument = new PdfDocument(data);
// Access the first page
let page: PdfPage = document.getPage(0);
// Get graphics from the page
let graphics: PdfGraphics = page.graphics;
// Load the image (Base64 string or Uint8Array)
let image: PdfImage = new PdfBitmap('/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z');
// Draw the image
image.draw(graphics, { x: 10, y: 10 });
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an existing PDF document
var document = new ej.pdf.PdfDocument(data);
// Access the first page
var page = document.getPage(0);
// Get graphics from the page
var graphics = page.graphics;
// Load the image (Base64 string or Uint8Array)
var image = new ej.pdf.PdfBitmap('/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z');
// Draw the image
image.draw(graphics, { x: 10, y: 10 });
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% endtabs %}

## Working with Multi-Frame TIFF Images

Use the `PdfTiffImage` class to inspect the number of frames in a TIFF image and switch between frames before drawing. You can also load a specific zero-based frame directly with `new PdfBitmap(tiffData, frameIndex)`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { PdfDocument, PdfTiffImage } from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Load a multi-frame TIFF image from Uint8Array or Base64 string
let tiffImage: PdfTiffImage = new PdfTiffImage(tiffBytes);
// Get the total number of frames
let totalFrames: number = tiffImage.frameCount;
// Draw each frame on its own page
for (let i: number = 0; i < totalFrames; i++) {
    tiffImage.activeFrameIndex = i;
    document.addPage().graphics.drawImage(
        tiffImage,
        { x: 10, y: 10, width: 200, height: 200 }
    );
}
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Load a multi-frame TIFF image from Uint8Array or Base64 string
var tiffImage = new ej.pdf.PdfTiffImage(tiffBytes);
// Get the total number of frames
var totalFrames = tiffImage.frameCount;
// Draw each frame on its own page
for (var i = 0; i < totalFrames; i++) {
    tiffImage.activeFrameIndex = i;
    document.addPage().graphics.drawImage(
        tiffImage,
        { x: 10, y: 10, width: 200, height: 200 }
    );
}
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% endtabs %}

## Reading Image Dimensions

The [PdfImage](https://ej2.syncfusion.com/documentation/api/pdf/pdfimage) class exposes `width`, `height`, and the read-only `physicalDimension` property (`Size` with `width` and `height`) so you can inspect or adjust an image's dimensions before drawing it.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { PdfBitmap, Size } from '@syncfusion/ej2-pdf';

// Load an image from Uint8Array or Base64 string
let image: PdfBitmap = new PdfBitmap(imageBytes);
// Read width, height, and physicalDimension
let width: number = image.width;
let height: number = image.height;
let dimension: Size = image.physicalDimension;
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Load an image from Uint8Array or Base64 string
var image = new ej.pdf.PdfBitmap(imageBytes);
// Read width, height, and physicalDimension
var width = image.width;
var height = image.height;
var dimension = image.physicalDimension;
{% endhighlight %}
{% endtabs %}

## Clipping and Graphics State

The following example demonstrates how to apply a clipping region and manage the graphics state in a PDF document using the [PdfGraphics](https://ej2.syncfusion.com/documentation/api/pdf/pdfgraphics) class. The [save](https://ej2.syncfusion.com/documentation/api/pdf/pdfgraphics#save) and [restore](https://ej2.syncfusion.com/documentation/api/pdf/pdfgraphics#restore) methods preserve the current graphics state, while the [setClip](https://ej2.syncfusion.com/documentation/api/pdf/pdfgraphics#setclip) method defines a clipping region that restricts drawing operations to its area.

`PdfFillMode` determines how the clipping path is filled:

- `PdfFillMode.alternate` — Uses the even-odd rule. A point is inside the region if a ray from it crosses the path an odd number of times. Suitable for paths with self-intersections or holes.
- `PdfFillMode.winding` — Uses the non-zero winding rule. A point is inside the region if the winding number around it is non-zero. Suitable for nested and overlapping paths.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { PdfDocument, PdfPage, PdfGraphics, PdfImage, PdfBitmap, PdfGraphicsState, PdfFillMode } from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Add a page
let page: PdfPage = document.addPage();
// Get graphics from the page
let graphics: PdfGraphics = page.graphics;
// Load the image (Base64 string or Uint8Array)
let image: PdfImage = new PdfBitmap('/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z');
// Save the current graphics state (to restore later)
let state: PdfGraphicsState = graphics.save();
// Define a clip region partially overlapping the image
graphics.setClip({ x: 10, y: 10, width: 200, height: 80 }, PdfFillMode.alternate);
// Draw the image
graphics.drawImage(image, { x: 10, y: 10, width: 200, height: 100 });
// Restore the graphics state to remove the clipping region
graphics.restore(state);
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Add a page
var page = document.addPage();
// Get graphics from the page
var graphics = page.graphics;
// Load the image (Base64 string or Uint8Array)
var image = new ej.pdf.PdfBitmap('/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z');
// Save the current graphics state (to restore later)
var state = graphics.save();
// Define a clip region partially overlapping the image
graphics.setClip({ x: 10, y: 10, width: 200, height: 80 }, ej.pdf.PdfFillMode.alternate);
// Draw the image
graphics.drawImage(image, { x: 10, y: 10, width: 200, height: 100 });
// Restore the graphics state to remove the clipping region
graphics.restore(state);
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% endtabs %}

## Applying Transparency and Rotation to the Image

The following example demonstrates how to apply transparency and rotation to an image in a PDF document using the [PdfGraphics](https://ej2.syncfusion.com/documentation/api/pdf/pdfgraphics) class. Transparency is controlled through the graphics state, while rotation is applied by transforming the graphics context before drawing the image, enabling advanced visual effects.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { PdfDocument, PdfPage, PdfGraphics, PdfImage, PdfBitmap, PdfGraphicsState } from '@syncfusion/ej2-pdf';

// Create a new PDF document
let document: PdfDocument = new PdfDocument();
// Add a page
let page: PdfPage = document.addPage();
// Get graphics from the page
let graphics: PdfGraphics = page.graphics;
// Load the image (Base64 string or Uint8Array)
let image: PdfImage = new PdfBitmap('/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z');
// Save the current graphics state (to restore later)
let state: PdfGraphicsState = graphics.save();
// Translate the coordinate system to the required position
graphics.translateTransform({ x: 100, y: 100 });
// Apply transparency
graphics.setTransparency(0.5);
// Rotate the coordinate system
graphics.rotateTransform(-45);
// Draw the image
image.draw(graphics, { x: 10, y: 20 });
// Restore the graphics state
graphics.restore(state);
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a new PDF document
var document = new ej.pdf.PdfDocument();
// Add a page
var page = document.addPage();
// Get graphics from the page
var graphics = page.graphics;
// Load the image (Base64 string or Uint8Array)
var image = new ej.pdf.PdfBitmap('/9j/4AAQSkZJRgABAQEAkACQAAD/4....QB//Z');
// Save the current graphics state (to restore later)
var state = graphics.save();
// Translate the coordinate system to the required position
graphics.translateTransform({ x: 100, y: 100 });
// Apply transparency
graphics.setTransparency(0.5);
// Rotate the coordinate system
graphics.rotateTransform(-45);
// Draw the image
image.draw(graphics, { x: 10, y: 20 });
// Restore the graphics state
graphics.restore(state);
// Save the document
document.save('Output.pdf');
// Close the document
document.destroy();
{% endhighlight %}
{% endtabs %}

## Image Limitations

- **Existing PDF image manipulation**: The library does not provide public APIs to retrieve image metadata, extract embedded images, replace images, or remove images from an existing PDF document.
- **EMF format**: Enhanced Metafile (EMF) images are not supported.
- **Animated GIFs**: Only the first frame of a GIF image is loaded when creating a `PdfBitmap`.
- **Multi-frame indexing**: Frame indexing (`frameIndex` in `PdfBitmap` and `PdfTiffImage`) applies only to TIFF images. Passing a non-zero frame index for single-frame formats throws an error.

## Additional Resources

- [JavaScript PDF Library](https://www.syncfusion.com/document-sdk/javascript-pdf-library)
- [JavaScript PDF Library documentation](https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/overview)
- [JavaScript PDF Library API reference](https://ej2.syncfusion.com/documentation/api/pdf)
- [JavaScript PDF Library examples](https://document.syncfusion.com/demos/document-library/javascript/#/tailwind3/pdf/default.html)