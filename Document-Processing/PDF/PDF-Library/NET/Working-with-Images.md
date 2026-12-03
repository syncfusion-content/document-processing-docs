---
title: Images in .NET PDF Library | Syncfusion
description: Learn how to add or replace raster and vector images in PDF documents using the Syncfusion .NET PDF Library.
platform: document-processing
control: PDF
documentation: UG
appliesto: Document SDK
---

# Images in .NET PDF Library

Syncfusion<sup>&reg;</sup> PDF supports both raster and vector images.

Images are supported through the [PdfImage](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfImage.html) class, which is an abstract base class that provides the common functionality for [PdfBitmap](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfBitmap.html) and [PdfMetafile](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfMetafile.html) classes.

## Inserting an image in a new document

The following raster images are supported in Essential<sup>&reg;</sup> PDF.

* BMP
* JPEG
* JPEG with Exif standard
* GIF
* PNG
* TIFF
* ICO and ICON

You can load image streams, files on disk, and use System.Drawing.Bitmap objects to draw the images through the [DrawImage](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html#Syncfusion_Pdf_Graphics_PdfGraphics_DrawImage_Syncfusion_Pdf_Graphics_PdfImage_System_Drawing_PointF_) method of the [PdfGraphics](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html) class.

N> For using image formats other than PNG and JPEG in ASP.NET Core, you need to include the [Syncfusion.Pdf.Imaging.Net.Core](https://www.nuget.org/packages/Syncfusion.Pdf.Imaging.Net.Core) package in your project. This package provides the necessary support for handling other raster image formats like BMP, GIF, TIFF, and ICO.

The following code snippet shows how to add a file from disk to the PDF document.

{% tabs %}  

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Insert-image-in-a-new-PDF-document/.NET/Insert-image-in-a-new-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a new PDF document.
PdfDocument doc = new PdfDocument();
//Add a page to the document.
PdfPage page = doc.Pages.Add();

//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;
//Load the image from the disk.
FileStream imageStream = new FileStream("Autumn Leaves.jpg", FileMode.Open, FileAccess.Read);
PdfBitmap image = new PdfBitmap(imageStream);
//Draw the image.
graphics.DrawImage(image, 0, 0);

//Save and close the document.
doc.Save("Output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a new PDF document.
PdfDocument doc = new PdfDocument();
//Add a page to the document.
PdfPage page = doc.Pages.Add();

//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;
//Load the image from the disk.
PdfBitmap image = new PdfBitmap("Autumn Leaves.jpg");
//Draw the image.
graphics.DrawImage(image, 0, 0);

//Save and close the document.
doc.Save("Output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics

'Create a new PDF document.
Dim doc As New PdfDocument()
'Add a page to the document.
Dim page As PdfPage = doc.Pages.Add()

'Create PDF graphics for the page.
Dim graphics As PdfGraphics = page.Graphics
'Load the image from the disk.
Dim image As New PdfBitmap("Autumn Leaves.jpg")
'Draw the image.
graphics.DrawImage(image, 0, 0)

'Save and close the document.
doc.Save("Output.pdf")
doc.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Insert-image-in-a-new-PDF-document/).

## Inserting an image in an existing document

You can add images to an existing PDF document by loading the PDF with [PdfLoadedDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html) and drawing the image on a [PdfLoadedPage](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedPage.html). The following code example shows how to add an image loaded from a file path or from a stream.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Insert-image-in-an-existing-PDF-document/.NET/Insert-image-in-an-existing-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;

//Load the PDF document.
FileStream inputStream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read);
PdfLoadedDocument doc = new PdfLoadedDocument(inputStream);
//Get the first page from the document.
PdfLoadedPage page = doc.Pages[0] as PdfLoadedPage;

//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;
//Load the image from a file.
FileStream imageStream = new FileStream("Autumn Leaves.jpg", FileMode.Open, FileAccess.Read);
PdfBitmap image = new PdfBitmap(imageStream);
//Draw the image.
graphics.DrawImage(image, 0, 0);

//Save and close the document.
doc.Save("Output.pdf");
doc.Close(true);
imageStream.Close();
inputStream.Close();

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;

//Load a PDF document
PdfLoadedDocument doc = new PdfLoadedDocument("input.pdf");
//Get first page from document
PdfLoadedPage page = doc.Pages[0] as PdfLoadedPage;

//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;
//Load the image from the disk
PdfBitmap image = new PdfBitmap("Autumn Leaves.jpg");
//Draw the image
graphics.DrawImage(image, 0, 0);

//Save the document
doc.Save("Output.pdf");
//Close the document
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Parsing

'Load a PDF document
Dim doc As New PdfLoadedDocument("input.pdf")
'Get first page from document
Dim page As PdfLoadedPage = TryCast(doc.Pages(0), PdfLoadedPage)

'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics
'Load the image from the disk
Dim image As New PdfBitmap("Autumn Leaves.jpg")
'Draw the image
graphics.DrawImage(image, 0, 0)

'Save the document
doc.Save("Output.pdf")
'Close the document
doc.Close(True)

{% endhighlight %}
{% endtabs %}  

To add image from stream, use the below code snippet.

{% tabs %}  

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Insert-image-in-an-existing-PDF-document/.NET/Insert-image-in-an-existing-PDF-document/Program.cs" %} 

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;

//Load the PDF document.
PdfLoadedDocument doc = new PdfLoadedDocument("Input.pdf");
//Get the first page from the document.
PdfLoadedPage page = doc.Pages[0] as PdfLoadedPage;

//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;
//Load the image from the disk
FileStream imageStream = new FileStream("Autumn Leaves.jpg", FileMode.Open, FileAccess.Read);
PdfBitmap image = new PdfBitmap(imageStream);
//Draw the image
graphics.DrawImage(image, 0, 0);

//Save the document
doc.Save("Output.pdf");
//Close the document
doc.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;

//Load a PDF document
PdfLoadedDocument doc = new PdfLoadedDocument("input.pdf");
//Get first page from document
PdfLoadedPage page = doc.Pages[0] as PdfLoadedPage;

//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;
//Load the image
Stream imageStream = File.OpenRead("Autumn Leaves.jpg");
PdfBitmap image = new PdfBitmap(imageStream);
//Draw the image.
graphics.DrawImage(image, 0, 0);

//Save and close the document.
doc.Save("Output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports Syncfusion.Pdf.Parsing

'Load the PDF document.
Dim doc As New PdfLoadedDocument("Input.pdf")
'Get the first page from the document.
Dim page As PdfLoadedPage = TryCast(doc.Pages(0), PdfLoadedPage)

'Create PDF graphics for the page.
Dim graphics As PdfGraphics = page.Graphics
'Load the image from a stream.
Dim imageStream As Stream = File.OpenRead("Autumn Leaves.jpg")
Dim image As New PdfBitmap(imageStream)
'Draw the image.
graphics.DrawImage(image, 0, 0)

'Save and close the document.
doc.Save("Output.pdf")
doc.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Insert-image-in-an-existing-PDF-document/).


## Inserting a vector image

Syncfusion<sup>&reg;</sup> PDF supports adding metafile vector images. During the insertion, the metafile graphics are converted to native PDF graphics, which support text selection and searching. The following metafile formats are supported.

* EMF (Enhanced Metafile)
* EMF Plus
* EMF Plus Dual
* WMF (Windows Metafile)

For cross-platform .NET applications, install the [Syncfusion.MetafileRenderer.Net.Core](https://www.nuget.org/packages/Syncfusion.MetafileRenderer.Net.Core) NuGet package from [NuGet.org](https://www.nuget.org/). This package provides the `MetafileRenderer` class, which converts EMF and WMF streams into PDF templates that can be rendered in PDF documents.

For Windows-specific applications, The [PdfMetafile](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfMetafile.html) class loads EMF images, and the [PdfMetafileLayoutFormat](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfMetafileLayoutFormat.html) class allows you to control how text and images are split across pages in the PDF document. The following code example illustrates this.

{% tabs %}  

{% highlight c# tabtitle="C# [Cross-platform]" %} 

using Syncfusion.Drawing;
using Syncfusion.Metafile;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a new PDF document.
PdfDocument document = new PdfDocument();
//Open the EMF file as a stream.
using (FileStream metafileStream = new FileStream("Input.emf", FileMode.Open, FileAccess.Read))
{
    //Create a new instance of the MetafileRenderer class.
    MetafileRenderer renderer = new MetafileRenderer();
    //Convert the Metafile stream to a PdfTemplate.
    PdfTemplate template = renderer.ConvertToPdfTemplate(metafileStream);
    //Set the page size to match the template size.
    document.PageSettings.Size = new Syncfusion.Drawing.SizeF(template.Size);
    //Remove page margins.
    document.PageSettings.Margins.All = 0;
    //Add a page to the document.
    PdfPage page = document.Pages.Add();
    //Get the PDF page graphics.
    PdfGraphics graphics = page.Graphics;
    //Draw the template on the PDF page.
    graphics.DrawPdfTemplate(template, PointF.Empty);
}
//Save the PDF document.
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;
using System.Drawing;

//Create a PDF Document
PdfDocument doc = new PdfDocument();
//Add pages to the document
PdfPage page = doc.Pages.Add();

//Create PDF graphics for the page
PdfGraphics graphics = page.Graphics;
//Create the layout format
PdfMetafileLayoutFormat format = new PdfMetafileLayoutFormat();
//Split text and image between pages
format.SplitImages = true;
format.SplitTextLines = true;
//Create a Metafile instance
PdfMetafile metaChart = new PdfMetafile("MetaChart.emf");
//Draw the Metafile in the page
metaChart.Draw(page, PointF.Empty, format);

//Save the document
doc.Save("Output.pdf");
//Close the document
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Graphics
Imports System.Drawing

'Create a PDF Document
Dim doc As New PdfDocument()
'Add pages to the document
Dim page As PdfPage = doc.Pages.Add()

'Create PDF graphics for the page
Dim graphics As PdfGraphics = page.Graphics
'Create the layout format
Dim format As New PdfMetafileLayoutFormat()
'Split text and image between pages
format.SplitImages = True
format.SplitTextLines = True
'Create a Metafile instance
Dim metaChart As New PdfMetafile("MetaChart.emf")
'Draw the Metafile in the page
metaChart.Draw(page, PointF.Empty, format)

'Save the document
doc.Save("Output.pdf")
'Close the document
doc.Close(True)

{% endhighlight %}

{% endtabs %}  

You can download a complete working Cross-platform sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Converting-Metafile-to-PDF/.NET).

You can download a complete working Window-specific sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Insert-vector-image-in-a-PDF-document/).

N> EMF and WMF images can be converted on cross-platform .NET applications by using the `Syncfusion.MetafileRenderer.Net.Core` NuGet package. On Windows-specific platforms, you can also use the PdfMetafile class for rendering Metafile images directly into PDF documents. 

## Working with image masking

Syncfusion<sup>&reg;</sup> PDF supports grayscale image masking through the [PdfImageMask](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfImageMask.html) class and one-bit stencil masking through the `PdfStencilMask` class. A grayscale image mask controls the opacity of the corresponding pixels in the source image. A stencil mask determines which pixels are painted and which leave the underlying page content visible.

### Applying a grayscale image mask

The following code example shows how to add a mask to a TIFF image.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Add-a-mask-to-TIFF-image/.NET/Add-a-mask-to-TIFF-image/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a PDF document.
PdfDocument doc = new PdfDocument();
//Add a page to the document.
PdfPage page = doc.Pages.Add();

//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;
//Load the TIFF image.
FileStream imageStream = new FileStream("image.tif", FileMode.Open, FileAccess.Read);
PdfTiffImage image = new PdfTiffImage(imageStream);
//Create the masking image.
FileStream maskStream = new FileStream("mask.bmp", FileMode.Open, FileAccess.Read);
PdfImageMask mask = new PdfImageMask(new PdfTiffImage(maskStream));
image.Mask = mask;
//Draw the image.
graphics.DrawImage(image, 0, 0);

//Save and close the document.
doc.Save("Output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a PDF document.
PdfDocument doc = new PdfDocument();
//Add a page to the document.
PdfPage page = doc.Pages.Add();

//Create PDF graphics for the page.
PdfGraphics graphics = page.Graphics;
//Load the TIFF image.
PdfTiffImage image = new PdfTiffImage("image.tif");
//Create the masking image.
PdfImageMask mask = new PdfImageMask(new PdfBitmap("mask.bmp"));
image.Mask = mask;
//Draw the image.
graphics.DrawImage(image, 0, 0);

//Save and close the document.
doc.Save("Output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics

'Create a PDF document.
Dim doc As New PdfDocument()
'Add a page to the document.
Dim page As PdfPage = doc.Pages.Add()

'Create PDF graphics for the page.
Dim graphics As PdfGraphics = page.Graphics
'Load the TIFF image.
Dim image As New PdfTiffImage("image.tif")
'Create the masking image.
Dim mask As New PdfImageMask(New PdfBitmap("mask.bmp"))
image.Mask = mask
'Draw the image.
graphics.DrawImage(image, 0, 0)

'Save and close the document.
doc.Save("Output.pdf")
doc.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Add-a-mask-to-TIFF-image/).

N> The TIFF image masking example in ASP.NET Core requires the [Syncfusion.Pdf.Imaging.Net.Core](https://www.nuget.org/packages/Syncfusion.Pdf.Imaging.Net.Core) package.

### Applying a stencil mask to a bitmap image

Use `PdfStencilMask` in the `Syncfusion.Pdf.Graphics` namespace to apply a one-bit mask to a `PdfBitmap`. This is useful for placing seals, signatures, or logos over page content without an opaque background. Assign the stencil mask to the bitmap's `Mask` property before drawing the image.

By default, a mask sample of `1` paints the corresponding image pixel, and `0` leaves the page content visible. Stencil masking provides binary coverage, not fractional alpha transparency.

#### Creating a stencil mask from the image alpha channel

Use `PdfStencilMask.FromAlpha()` to derive the mask from the target bitmap's alpha channel when the image is drawn. Fully transparent pixels remain hidden, and fully opaque pixels are painted. Partially transparent pixels use an 8-by-8 ordered-dither pattern to approximate their coverage with painted and hidden pixels.

The following example applies an alpha-derived stencil mask to a transparent PNG image. Keep the bitmap and its input stream open until the document is saved.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a PDF document and add a page.
PdfDocument doc = new PdfDocument();
PdfPage page = doc.Pages.Add();
//Load a PNG image with an alpha channel.
using (FileStream imageStream = new FileStream("seal.png", FileMode.Open, FileAccess.Read))
using (PdfBitmap image = new PdfBitmap(imageStream))
{
    //Assign the stencil mask before drawing the image.
    image.Mask = PdfStencilMask.FromAlpha();
    page.Graphics.DrawImage(image, 40, 40, 180, 70);

    //Save and close the document before disposing the image and stream.
    doc.Save("Output.pdf");
    doc.Close(true);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a PDF document and add a page.
PdfDocument doc = new PdfDocument();
PdfPage page = doc.Pages.Add();
//Load a PNG image with an alpha channel.
using (PdfBitmap image = new PdfBitmap("seal.png"))
{
    //Assign the stencil mask before drawing the image.
    image.Mask = PdfStencilMask.FromAlpha();
    page.Graphics.DrawImage(image, 40, 40, 180, 70);

    //Save and close the document before disposing the image.
    doc.Save("Output.pdf");
    doc.Close(true);
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics

'Create a PDF document and add a page.
Dim doc As New PdfDocument()
Dim page As PdfPage = doc.Pages.Add()
'Load a PNG image with an alpha channel.
Using image As New PdfBitmap("seal.png")
    'Assign the stencil mask before drawing the image.
    image.Mask = PdfStencilMask.FromAlpha()
    page.Graphics.DrawImage(image, 40, 40, 180, 70)

    'Save and close the document before disposing the image.
    doc.Save("Output.pdf")
    doc.Close(True)
End Using

{% endhighlight %}

{% endtabs %}

N> `FromAlpha()` has a `threshold` parameter with a default value of `128`, but alpha-derived ordered dithering does not use this value. For a fixed alpha cutoff, use an image-source constructor as shown below. If the target bitmap has no alpha channel, `FromAlpha()` does not apply a stencil mask.

#### Creating a stencil mask from another image

Create a `PdfStencilMask` from an encoded image stream or a supported `PdfBitmap` to use an external image as the mask. These constructors convert the source immediately and use a threshold of `128` by default:

* For a source with an alpha channel, alpha values greater than or equal to the threshold paint the target image.
* For a source without an alpha channel, luminance values below the threshold paint the target image. With the default threshold, dark areas paint and light areas hide the target image.

The following snippets replace the mask assignment in the preceding example. The stream constructor accepts PNG and uncompressed BMP images. The stream must be readable and seek able. The constructor reads from the beginning, restores the original position, and leaves the stream open.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Convert an external PNG image to a one-bit stencil mask.
using (FileStream maskStream = new FileStream("mask.png", FileMode.Open, FileAccess.Read))
{
    image.Mask = new PdfStencilMask(maskStream, threshold: 128);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Convert an external PNG image to a one-bit stencil mask.
using (PdfBitmap maskImage = new PdfBitmap("mask.png"))
{
    image.Mask = new PdfStencilMask(maskImage, threshold: 128);
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Convert an external PNG image to a one-bit stencil mask.
Using maskImage As New PdfBitmap("mask.png")
    image.Mask = New PdfStencilMask(maskImage, threshold:=128)
End Using

{% endhighlight %}

{% endtabs %}

To use a fixed alpha cutoff from the target PNG itself, assign `image.Mask = new PdfStencilMask(image, threshold: 128);` before drawing instead of calling `FromAlpha()`. Support for bitmap mask-source formats depends on the platform; use a PNG source for cross-platform bitmap conversion.

#### Creating a stencil mask from one-bit data

Use the byte-array constructor when you already have packed one-bit mask samples. Store pixels from left to right, most significant bit first, and rows from top to bottom. Pad each row to a byte boundary. The required array length is `((width + 7) / 8) * height` bytes using integer division. For example, a 9-pixel-wide, 2-row mask requires 4 bytes.

The following snippets replace the mask assignment in the first example with an 8-by-8 diamond-shaped mask. The mask scales to the image's drawn bounds; its pixel dimensions do not need to match the bitmap's dimensions.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Each byte represents one row of the 8-by-8 mask.
byte[] maskData = { 0x18, 0x3C, 0x7E, 0xFF, 0xFF, 0x7E, 0x3C, 0x18 };
image.Mask = new PdfStencilMask(maskData, width: 8, height: 8);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Each byte represents one row of the 8-by-8 mask.
byte[] maskData = { 0x18, 0x3C, 0x7E, 0xFF, 0xFF, 0x7E, 0x3C, 0x18 };
image.Mask = new PdfStencilMask(maskData, width: 8, height: 8);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Each byte represents one row of the 8-by-8 mask.
Dim maskData As Byte() = {&H18, &H3C, &H7E, &HFF, &HFF, &H7E, &H3C, &H18}
image.Mask = New PdfStencilMask(maskData, width:=8, height:=8)

{% endhighlight %}

{% endtabs %}

#### Inverting and inspecting a stencil mask

Set `Invert` to `true` before drawing to reverse the mask: `0` paints the image and `1` hides it. You can also pass `invert: true` to a constructor or to `FromAlpha()` (`invert:=True` in VB.NET).

For masks created from raw data or an external image, `Width` and `Height` return the mask dimensions, and `GetMaskData()` returns a copy of the packed one-bit samples. Changing `Invert` changes how the samples are interpreted; it does not change the stored bytes.

A mask created with `FromAlpha()` has `UseImageAlpha` set to `true`. It does not store samples: `Width` and `Height` return `0`, and `GetMaskData()` returns `null` (`Nothing` in VB.NET), even after the image is drawn.

N> A stencil mask avoids fractional transparency for the masked bitmap, but does not by itself make the document PDF/A compliant. The rest of the document must also meet the required conformance level.

## Replacing images in an existing PDF document

Syncfusion<sup>&reg;</sup> PDF allows you to replace images in an existing PDF document. The [ReplaceImage](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfPageBase.html#Syncfusion_Pdf_PdfPageBase_ReplaceImage_System_Int32_Syncfusion_Pdf_Graphics_PdfImage_) method of [PdfLoadedPage](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedPage.html) replaces the image at the specified index with a new `PdfImage` instance.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;

//Load the PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

//Create the replacement image.
FileStream imageStream = new FileStream(Path.GetFullPath("Autumn Leaves.jpg"), FileMode.Open, FileAccess.Read);
PdfBitmap bmp = new PdfBitmap(imageStream);
//Replace the first image in the first page.
loadedDocument.Pages[0].ReplaceImage(0, bmp);

//Save and close the document.
loadedDocument.Save("Output.pdf");
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Graphics;
using Syncfusion.Pdf.Parsing;

//Load the PDF document.
PdfLoadedDocument doc = new PdfLoadedDocument("image.pdf");
//Create the replacement image.
PdfBitmap image = new PdfBitmap("Autumn Leaves.jpg");
//Replace the first image in the first page.
doc.Pages[0].ReplaceImage(0, image);

//Save and close the document.
doc.Save("Output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing
Imports Syncfusion.Pdf.Graphics

'Load the PDF document.
Dim doc As New PdfLoadedDocument("image.pdf")
'Create the replacement image.
Dim image As New PdfBitmap("Autumn Leaves.jpg")
'Replace the first image in the first page.
doc.Pages(0).ReplaceImage(0, image)

'Save and close the document.
doc.Save("Output.pdf")
doc.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Replace-image-in-an-existing-PDF-document/).

## Image pagination

You can allow a large image to paginate across multiple pages in the PDF document. This is done by setting the [Layout](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfLayoutFormat.html#Syncfusion_Pdf_Graphics_PdfLayoutFormat_Layout) property of the [PdfLayoutFormat](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfLayoutFormat.html) class to [PdfLayoutType.Paginate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfLayoutType.html) and drawing the image with the `Draw(page, x, y, format)` overload of `PdfBitmap`.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Paginate-an-image-in-PDF-document/.NET/Paginate-an-image-in-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a new document.
PdfDocument doc = new PdfDocument();
//Add a new page.
PdfPage page = doc.Pages.Add();

//Load a bitmap.
FileStream imageStream = new FileStream("Autumn Leaves.jpg", FileMode.Open, FileAccess.Read);
PdfBitmap image = new PdfBitmap(imageStream);
//Set layout properties to make the element break across pages.
PdfLayoutFormat format = new PdfLayoutFormat();
format.Break = PdfLayoutBreakType.FitPage;
format.Layout = PdfLayoutType.Paginate;
//Draw the image.
image.Draw(page, 20, 400, format);

//Save and close the PDF.
doc.Save("output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a new document.
PdfDocument doc = new PdfDocument();
//Add a new page.
PdfPage page = doc.Pages.Add();

//Load a bitmap.
PdfBitmap image = new PdfBitmap("input.jpg");
//Set layout properties to make the element break across pages.
PdfLayoutFormat format = new PdfLayoutFormat();
format.Break = PdfLayoutBreakType.FitPage;
format.Layout = PdfLayoutType.Paginate;
//Draw the image.
image.Draw(page, 20, 400, format);

//Save and close the PDF.
doc.Save("output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics

'Create a new document.
Dim doc As New PdfDocument()
'Add a new page.
Dim page As PdfPage = doc.Pages.Add()

'Load a bitmap.
Dim image As New PdfBitmap("input.jpg")
'Set layout properties to make the element break across pages.
Dim format As New PdfLayoutFormat()
format.Break = PdfLayoutBreakType.FitPage
format.Layout = PdfLayoutType.Paginate
'Draw the image.
image.Draw(page, 20, 400, format)

'Save and close the PDF.
doc.Save("output.pdf")
doc.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Paginate-an-image-in-PDF-document). 

## Clipping and graphics state

This example demonstrates how to draw an image in a PDF document and apply a clipping region using the [SetClip](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html#Syncfusion_Pdf_Graphics_PdfGraphics_SetClip_System_Drawing_RectangleF_) method. Clipping restricts drawing to a defined area, allowing partial rendering of content. The code also uses the [Save](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html#Syncfusion_Pdf_Graphics_PdfGraphics_Save) and [Restore](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html#Syncfusion_Pdf_Graphics_PdfGraphics_Restore_Syncfusion_Pdf_Graphics_PdfGraphicsState_) methods of [PdfGraphics](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html) to manage the graphics state, enabling temporary clipping and restoring the full drawing area afterward.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Clipping-and-graphics-state/.NET/Clipping-and-graphics-state/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

// Create a new PDF document
using (PdfDocument document = new PdfDocument())
{
    // Add a page to the document
    PdfPage page = document.Pages.Add();
    // Get the graphics object for the page
    PdfGraphics graphics = page.Graphics;
    // Open the image file as a stream
    using FileStream imageStream = new FileStream(Path.GetFullPath("Input.png"), FileMode.Open, FileAccess.Read);
    // Load the image from the stream
    PdfBitmap image = new PdfBitmap(imageStream);

    // Save the current graphics state (to restore later)
    PdfGraphicsState state = graphics.Save();

    // Define a rectangular clipping region
    RectangleF clipRect = new RectangleF(50, 50, 200, 100);
    graphics.SetClip(clipRect);

    // Draw the image — only the part within the clipping region will be visible
    graphics.DrawImage(image, new RectangleF(40, 60, 150, 80));

    // Restore the graphics state to remove the clipping region
    graphics.Restore(state);
    // Draw the image again — this time the full image will be visible
    graphics.DrawImage(image, new RectangleF(60, 160, 150, 80));

    // Save the PDF document
    document.Save("Output.pdf");
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

// Create a new PDF document
using (PdfDocument document = new PdfDocument())
{
    // Add a page to the document
    PdfPage page = document.Pages.Add();
    // Get the graphics object for the page
    PdfGraphics graphics = page.Graphics;
    // Open the image file as a stream
    using FileStream imageStream = new FileStream(Path.GetFullPath("Input.png"), FileMode.Open, FileAccess.Read);
    // Load the image from the stream
    PdfBitmap image = new PdfBitmap(imageStream);

    // Save the current graphics state (to restore later)
    PdfGraphicsState state = graphics.Save();

    // Define a rectangular clipping region
    RectangleF clipRect = new RectangleF(50, 50, 200, 100);
    graphics.SetClip(clipRect);

    // Draw the image — only the part within the clipping region will be visible
    graphics.DrawImage(image, new RectangleF(40, 60, 150, 80));

    // Restore the graphics state to remove the clipping region
    graphics.Restore(state);
    // Draw the image again — this time the full image will be visible
    graphics.DrawImage(image, new RectangleF(60, 160, 150, 80));

    // Save the PDF document
    document.Save("Output.pdf");
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics

' Create a new PDF document
Using document As New PdfDocument()
    ' Add a page to the document
    Dim page As PdfPage = document.Pages.Add()

    ' Get the graphics object for the page
    Dim graphics As PdfGraphics = page.Graphics

    ' Open the image file as a stream
    Using imageStream As New FileStream(Path.GetFullPath("Input.png"), FileMode.Open, FileAccess.Read)
    ' Load the image from the stream
    Dim image As New PdfBitmap(imageStream)

    ' Save the current graphics state (to restore later)
    Dim state As PdfGraphicsState = graphics.Save()

    ' Define a rectangular clipping region
    Dim clipRect As New RectangleF(50, 50, 200, 100)
    graphics.SetClip(clipRect)

    ' Draw the image — only the part within the clipping region will be visible
    graphics.DrawImage(image, New RectangleF(40, 60, 150, 80))

    ' Restore the graphics state to remove the clipping region
    graphics.Restore(state)

    ' Draw the image again — this time the full image will be visible
    graphics.DrawImage(image, New RectangleF(60, 160, 150, 80))
    End Using

    ' Save the PDF document
    document.Save("Output.pdf")
End Using

{% endhighlight %}

{% endtabs %}  

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Clipping-and-graphics-state/.NET).

## Applying transparency and rotation to the image

You can add transparency and rotation to the image using the [SetTransparency](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html#Syncfusion_Pdf_Graphics_PdfGraphics_SetTransparency_System_Single_) and [RotateTransform](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html#Syncfusion_Pdf_Graphics_PdfGraphics_RotateTransform_System_Single_) methods of [PdfGraphics](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfGraphics.html). The transparency value is a floating-point number between 0 (fully transparent) and 1 (fully opaque). This is demonstrated in the following code example.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Add-transparancy-and-rotation-to-the-image/.NET/Add-transparancy-and-rotation-to-the-image/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create the document.
PdfDocument doc = new PdfDocument();
//Add a new page.
PdfPage page = doc.Pages.Add();

//Load the image as a stream.
FileStream imageStream = new FileStream("input.jpg", FileMode.Open, FileAccess.Read);
PdfBitmap image = new PdfBitmap(imageStream);
//Save the current graphics state.
PdfGraphicsState state = page.Graphics.Save();
//Translate the coordinate system to the required position.
page.Graphics.TranslateTransform(20, 100);
//Apply transparency.
page.Graphics.SetTransparency(0.5f);
//Rotate the coordinate system.
page.Graphics.RotateTransform(-45);
//Draw the image.
image.Draw(page, 0, 0);
//Restore the graphics state.
page.Graphics.Restore(state);

//Save and close the PDF.
doc.Save("output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create Document
PdfDocument doc = new PdfDocument();
//Add a new page
PdfPage page = doc.Pages.Add();

//Load a bitmap
PdfBitmap image = new PdfBitmap("input.jpg");
//save the current graphics state
PdfGraphicsState state = page.Graphics.Save();
//Translate the coordinate system to the  required position
page.Graphics.TranslateTransform(20, 100);
//Apply transparency
page.Graphics.SetTransparency(0.5f);
//Rotate the coordinate system
page.Graphics.RotateTransform(-45);
//Draw image
image.Draw(page, 0, 0);
//Restore the graphics state
page.Graphics.Restore(state);

//Save the PDF
doc.Save("output.pdf");
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics

'Create Document
Dim doc As New PdfDocument()
'Add a new page
Dim page As PdfPage = doc.Pages.Add()

'Load a bitmap
Dim image As New PdfBitmap("input.jpg")
'save the current graphics state
Dim state As PdfGraphicsState = page.Graphics.Save()
'Translate the coordinate system to the  required position
page.Graphics.TranslateTransform(20, 100)
'Apply transparency
page.Graphics.SetTransparency(0.5F)
'Rotate the coordinate system
page.Graphics.RotateTransform(-45)
' Draw image
image.Draw(page, 0, 0)
'Restore the graphics state
page.Graphics.Restore(state)

'Save the PDF
doc.Save("output.pdf")
doc.Close(True)

{% endhighlight %}

{% endtabs %}  

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Add-transparancy-and-rotation-to-the-image/). 

## Unit conversion in image position

The [PdfUnitConverter](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfUnitConvertor.html) class provides precise measurement conversion capabilities for PDF layouts. When positioning images in a PDF document, the converter translates pixel dimensions to PDF points, enabling millimeter-perfect placement and sizing. This ensures images maintain their aspect ratio while rendering at exact locations and filling designated spaces like rectangles.

The code example to illustrate the same is given below.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Unit-conversion-in-image-position/.NET/Unit-conversion-in-image-position/Program.cs" %} 

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a new PDF document
using (PdfDocument document = new PdfDocument())
{
    using (FileStream stream = new FileStream("Image.png", FileMode.Open, FileAccess.Read))
    {
        //Load the image from the disk
        PdfBitmap image = new PdfBitmap(stream);

        //Add the first section to the PDF document
        PdfSection section = document.Sections.Add();

        //Initialize unit converter
        PdfUnitConverter converter = new PdfUnitConverter();

        //Convert the image size from pixel to points
        SizeF size = converter.ConvertFromPixels(image.PhysicalDimension, PdfGraphicsUnit.Point);

        //Set section size based on the image size
        section.PageSettings.Size = size;

        // Set section orientation based on the image size (by default Portrait) 
        if (image.Width > image.Height)
            section.PageSettings.Orientation = PdfPageOrientation.Landscape;

        //Set a margin for the section
        section.PageSettings.Margins.All = 0;

        //Add a page to the section
        PdfPage page = section.Pages.Add();

        //Draw image
        page.Graphics.DrawImage(image, 0, 0);

        //Save the document
        document.Save("Output.pdf");
    }
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a new PDF document
using (PdfDocument document = new PdfDocument())
{
    using (FileStream stream = new FileStream("Image.png", FileMode.Open, FileAccess.Read))
    {
        //Load the image from the disk
        PdfBitmap image = new PdfBitmap(stream);

        //Add the first section to the PDF document
        PdfSection section = document.Sections.Add();

        //Initialize unit converter
        PdfUnitConverter converter = new PdfUnitConverter();

        //Convert the image size from pixel to points
        SizeF size = converter.ConvertFromPixels(image.PhysicalDimension, PdfGraphicsUnit.Point);

        //Set section size based on the image size
        section.PageSettings.Size = size;

        // Set section orientation based on the image size (by default Portrait) 
        if (image.Width > image.Height)
            section.PageSettings.Orientation = PdfPageOrientation.Landscape;

        //Set a margin for the section
        section.PageSettings.Margins.All = 0;

        //Add a page to the section
        PdfPage page = section.Pages.Add();

        //Draw image
        page.Graphics.DrawImage(image, 0, 0);

        //Save the document
        document.Save("Output.pdf");
    }
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics
Imports System.Drawing

Module Program
    Sub Main()
        ' Create a new PDF document
        Using document As New PdfDocument()

            ' Load the image from disk
            Using stream As New FileStream("Image.png", FileMode.Open, FileAccess.Read)
                Dim image As New PdfBitmap(stream)

                ' Add a section to the PDF document
                Dim section As PdfSection = document.Sections.Add()

                ' Initialize unit converter
                Dim converter As New PdfUnitConverter()

                ' Convert image size from pixels to points
                Dim size As SizeF = converter.ConvertFromPixels(image.PhysicalDimension, PdfGraphicsUnit.Point)

                ' Set section size based on image size
                section.PageSettings.Size = size

                ' Set orientation to landscape if image is wider than tall
                If image.Width > image.Height Then
                    section.PageSettings.Orientation = PdfPageOrientation.Landscape
                End If

                ' Remove margins
                section.PageSettings.Margins.All = 0

                ' Add a page to the section
                Dim page As PdfPage = section.Pages.Add()

                ' Draw the image at position (0, 0)
                page.Graphics.DrawImage(image, 0, 0)

                ' Save the document
                document.Save("Output.pdf")
            End Using
        End Using
    End Sub
End Module

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Unit-conversion-in-image-position/.NET).

## Converting multi page TIFF to PDF

Multi frame TIFF image can be converted to PDF document. This can be done by accessing each frame of the multi frame TIFF image and rendering it in each page of the PDF document using [PdfBitmap](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfBitmap.html) class.

The code snippet to illustrate the same is given below.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Converting-multi-page-TIFF-to-PDF/.NET/Converting-multi-page-TIFF-to-PDF/Program.cs" %} 

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a new PDF document
PdfDocument document = new PdfDocument();
//Set page margins
document.PageSettings.Margins.All = 0;

//Load the multi frame TIFF image from the disk
FileStream imageStream = new FileStream("image.tiff", FileMode.Open, FileAccess.Read);
PdfTiffImage tiffImage = new PdfTiffImage(imageStream);
//Get the frame count
int frameCount = tiffImage.FrameCount;
//Access each frame and draw into the page
for (int i = 0; i < frameCount; i++)
{
    PdfPage page = document.Pages.Add();
    PdfGraphics graphics = page.Graphics;
    tiffImage.ActiveFrame = i;
    graphics.DrawImage(tiffImage, 0, 0, page.GetClientSize().Width, page.GetClientSize().Height);
}
//Save and close the document
document.Save("Sample.pdf");
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Create a PDF document
PdfDocument document = new PdfDocument();
//Set page margins
document.PageSettings.Margins.All = 0;

//Load multi frame TIFF image
PdfBitmap tiffImage = new PdfBitmap("image.tiff");
//Get the frame count
int frameCount = tiffImage.FrameCount;
//Access each frame and draw into the page
for (int i = 0; i < frameCount; i++)
{
    PdfPage page = document.Pages.Add();
    PdfGraphics graphics = page.Graphics;
    tiffImage.ActiveFrame = i;
    graphics.DrawImage(tiffImage, 0, 0, page.GetClientSize().Width, page.GetClientSize().Height);
}
//Save and close the document
document.Save("Sample.pdf");
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics

'Create a PDF document
Dim document As New PdfDocument()
'Set page margins
document.PageSettings.Margins.All = 0

'Load multi frame TIFF image
Dim tiffImage As New PdfBitmap("image.tiff")
'Get the frame count
Dim frameCount As Integer = tiffImage.FrameCount
'Access each frame and draw into the page
For i As Integer = 0 To frameCount - 1
Dim page As PdfPage = document.Pages.Add()
Dim graphics As PdfGraphics = page.Graphics
tiffImage.ActiveFrame = i
graphics.DrawImage(tiffImage, 0, 0, page.GetClientSize().Width, page.GetClientSize().Height)
Next

'Save and close the document
document.Save("Sample.pdf")
document.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Converting-multi-page-TIFF-to-PDF).

N> 1. Essential PDF supports converting TIFF to PDF with [Syncfusion.Pdf.Imaging.Net.Core](https://www.nuget.org/packages/Syncfusion.Pdf.Imaging.Net.Core) package reference in ASP.NET Core.

## SVG to PDF

Essential<sup>&reg;</sup> PDF enables you to convert an SVG (Scalable Vector Graphics) file into a PDF document with high-quality rendering, accurate layout preservation, and full cross-platform support. The [SvgConverter](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.SvgConverter.html) class is used to convert an SVG file into a [PdfTemplate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Graphics.PdfTemplate.html), which can then be drawn into a PDF page. Please refer to the following code example.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Initialize SVG converter.
SvgConverter converter = new SvgConverter();
//Convert the SVG to Pdf Template.
PdfTemplate svg = converter.Convert("Input.svg");
//Create a new PDF document.
PdfDocument document = new PdfDocument();
//Update the page settings based on the SVG size.
document.PageSettings.Margins.All = 0;
document.PageSettings.Size = new SizeF(svg.Width, svg.Height);
//Add a new page.
PdfPage page = document.Pages.Add();
//Draw the template to the page.
page.Graphics.DrawPdfTemplate(svg, new PointF(0, 0), new SizeF(svg.Width, svg.Height));
//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Graphics;

//Initialize SVG converter.
SvgConverter converter = new SvgConverter();
//Convert the SVG to Pdf Template.
PdfTemplate svg = converter.Convert("Input.svg");
//Create a new PDF document.
PdfDocument document = new PdfDocument();
//Update the page settings based on the SVG size.
document.PageSettings.Margins.All = 0;
document.PageSettings.Size = new SizeF(svg.Width, svg.Height);
//Add a new page.
PdfPage page = document.Pages.Add();
//Draw the template to the page.
page.Graphics.DrawPdfTemplate(svg, new PointF(0, 0), new SizeF(svg.Width, svg.Height));
//Save the document
document.Save("Output.pdf");
//Close the document.
document.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Graphics

' Initialize SVG converter.
Dim converter As New SvgConverter()
' Convert the SVG to PDF template.
Dim svg As PdfTemplate = converter.Convert("Input.svg")
' Create a new PDF document.
Dim document As New PdfDocument()
' Update the page settings based on the SVG size.
document.PageSettings.Margins.All = 0
document.PageSettings.Size = New SizeF(svg.Width, svg.Height)
' Add a new page.
Dim page As PdfPage = document.Pages.Add()
' Draw the template to the page.
page.Graphics.DrawPdfTemplate(svg, New PointF(0, 0), New SizeF(svg.Width, svg.Height))
' Save the document.
document.Save("Output.pdf")
' Close the document.
document.Close(True)

{% endhighlight %}

{% endtabs %}

## Remove Images

The [RemoveImage](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfPageBase.html#Syncfusion_Pdf_PdfPageBase_RemoveImage_Syncfusion_Pdf_Exporting_PdfImageInfo_) method of the page collection allows you to remove an image. You can remove images from an existing document using Essential<sup>&reg;</sup> PDF.

The code snippet to illustrate the same is given below.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Images/Remove-images-from-PDF-document/.NET/Remove-images-from-PDF-document/Program.cs" %} 

using Syncfusion.Pdf;
using Syncfusion.Pdf.Exporting;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Load the first page.
PdfPageBase pageBase = loadedDocument.Pages[0];
//Extract images from the first page.
PdfImageInfo[] imageInfo = loadedDocument.Pages[0].GetImagesInfo();
//Remove the Image.
pageBase.RemoveImage(imageInfo[0]);

//Save and close the document
loadedDocument.Save("Sample.pdf");
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Exporting;
using Syncfusion.Pdf.Parsing;

//Load a PDF document
PdfLoadedDocument doc = new PdfLoadedDocument("input.pdf");
//Load the first page
PdfPageBase pageBase = doc.Pages[0];
//Extract images from the first page
PdfImageInfo imageInfo = pageBase.ImagesInfo[0];
//Remove the Image
pageBase.RemoveImage(imageInfo);

//Save the document
doc.Save("Output.pdf");
//Close the document
doc.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing

'Load an existing PDF 
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("input.pdf") 
'Load the first page 
Dim pageBase As PdfPageBase = loadedDocument.Pages(0)
'Extract images from the first page
Dim imageInfo As PdfImageInfo = pageBase.ImagesInfo(0)
'Remove the Image
pageBase.RemoveImage(imageInfo)

'Save the document
loadedDocument.Save("Output.pdf") 
'Close the document
loadedDocument.Close(True)

{% endhighlight %}
{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Images/Remove-images-from-PDF-document). 

N> Removing images from an existing PDF document in ASP.NET Core requires the [Syncfusion.Pdf.Imaging.Net.Core](https://www.nuget.org/packages/Syncfusion.Pdf.Imaging.Net.Core) package.

## Troubleshooting and FAQs

### Does the Syncfusion PDF Library support converting HEIC, HEIF, or HEVC files directly to PDF?

No. The Syncfusion PDF Library does not currently support converting HEIC, HEIF, or HEVC files directly to PDF.

The library supports commonly used raster image formats, including BMP, JPEG, GIF, PNG, TIFF, and ICO.

As a workaround, convert the HEIC or HEIF image to a supported format, such as JPEG or PNG, using a third-party image-processing library. You can then load the converted image using PdfBitmap and add it to the PDF document using the Syncfusion PDF Library.

HEVC is primarily a video compression format. To add HEVC content to a PDF, first extract the required video frame and convert it to a supported image format.
