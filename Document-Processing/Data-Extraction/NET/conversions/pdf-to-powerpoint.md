---
title: Convert PDF to PowerPoint in .NET Smart Data Extractor | Syncfusion
description: Convert PDF documents to PowerPoint using Smart Data Extractor. Transform PDF content into editable, structured PowerPoint presentations in .NET.
platform: document-processing
control: SmartDataExtractor
documentation: UG
keywords: Assemblies
---

# Convert PDF to PowerPoint in .NET Smart Data Extractor

PowerPoint (PPTX) is a presentation format used to create and edit slides. The Syncfusion® Smart Data Extractor library converts PDF files and images to PowerPoint in .NET, so you can edit the extracted text, tables, and images as slides.

## Assemblies and NuGet packages required

Refer to the following links for the assemblies and NuGet packages required based on your target platform to convert PDF or Image as a PowerPoint file using the Syncfusion® Smart Data Extractor library.

* [PDF to PowerPoint Conversion assemblies](/document-processing/data-extraction/net/Assemblies-required)
* [PDF to PowerPoint Conversion NuGet packages](/document-processing/data-extraction/net/Nuget-packages-required)

## Conversion Processing Modes

The Smart Data Extractor library automatically analyzes each PDF page and selects the most appropriate conversion approach to achieve the best balance between editing capability and layout preservation. The detected document type determines whether the content is processed using the selectable PDF workflow or the OCR-based workflow.

### Selectable PDF Conversion

When all pages in a PDF contain selectable text, vector content, tables, colors, or other structural elements, the document is treated as a **selectable PDF**. In this scenario, Smart Data Extractor directly analyzes the PDF content using the native PDF structure without performing OCR and ONNX-based layout detection.

This approach provides:

- Better text accuracy and editing capability.
- Preservation of text colors and formatting.
- Preservation of tables and cell structures.
- Preservation of images, charts, and page layout.
- Faster processing because OCR is not required.

### Hybrid PDF Conversion

A PDF page is considered **hybrid** when it contains both selectable text and images on the same page. In this case, Smart Data Extractor uses the OCR-based workflow and intelligently combines OCR results with existing PDF content. Existing selectable content is preserved, while additional OCR text outside image regions is incorporated into the output.

### Scanned PDF Conversion

If any page in the document contains only image content without a selectable text layer, the document is treated as a **scanned PDF**. This includes documents where:

- All pages are scanned images.
- One page is scanned and the remaining pages are selectable.
- A page contains only an image and no selectable text.

In these scenarios, Smart Data Extractor automatically performs OCR and ONNX-based layout analysis to recognize text, tables, and document structure before generating the PowerPoint presentation.

N> Even if most pages contain selectable text, the presence of a single scanned page causes the entire document to be processed using the OCR-based workflow to ensure consistent conversion results.

## Convert PDF or Image to PowerPoint Presentation

To convert a PDF document or Image into a PowerPoint using the **ExtractDataAsPresentation** method of the [DataExtractor](https://help.syncfusion.com/cr/document-processing/Syncfusion.SmartDataExtractor.DataExtractor.html) class, refer to the following code example:

{% tabs %} 

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.SmartDataExtractor;
using Syncfusion.Presentation;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
  //Initialize the Data Extractor.
  DataExtractor extractor = new DataExtractor();
  //Extract data as IPresentation.
  IPresentation presentation = extractor.ExtractDataAsPresentation(stream);
  using MemoryStream saveStream = new MemoryStream();
  //Save the extracted PowerPoint data into an output file.
  presentation.Save(saveStream);
  presentation.Close();
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.SmartDataExtractor;
using Syncfusion.Presentation;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
  //Initialize the Data Extractor.
  DataExtractor extractor = new DataExtractor();
  //Extract data as IPresentation.
  IPresentation presentation = extractor.ExtractDataAsPresentation(stream);
  using MemoryStream saveStream = new MemoryStream();
  //Save the extracted PowerPoint data into an output file.
  presentation.Save(saveStream);
  presentation.Close();
}

{% endhighlight %}

{% endtabs %}

N> If you want to convert an image instead of a PDF, replace the input stream with the image file (for example, Input.jpg or Input.png). The rest of the code remains unchanged.

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Data-Extraction/Smart-Data-Extractor/Convert-data-as-PPTX-from-PDF/.NET).

## Convert a range of PDF pages to PowerPoint

To convert a specific range of PDF pages from the PDF document into PowerPoint by using the **ExtractDataAsPresentation** method of the [DataExtractor](https://help.syncfusion.com/cr/document-processing/Syncfusion.SmartDataExtractor.DataExtractor.html) class, refer to the following code example:

{% tabs %} 

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.SmartDataExtractor;
using Syncfusion.Presentation;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Set the page range for conversion (example: pages 2 to 4).
    extractor.PageRange = new int[,] { { 2, 4 } };
    //Convert the selected pages into a PowerPoint presentation.
    IPresentation presentation = extractor.ExtractDataAsPresentation(stream);
    using MemoryStream saveStream = new MemoryStream();
    //Save the extracted PowerPoint data into an output file.
	presentation.Save(saveStream);
    presentation.Close();
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.SmartDataExtractor;
using Syncfusion.Presentation;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Set the page range for conversion (example: pages 2 to 4).
    extractor.PageRange = new int[,] { { 2, 4 } };
    //Convert the selected pages to a PowerPoint presentation.
    IPresentation presentation = extractor.ExtractDataAsPresentation(stream);
    //Save the PowerPoint presentation.
    using MemoryStream saveStream = new MemoryStream();
    //Save the extracted PowerPoint data into an output file.
	presentation.Save(saveStream);
    presentation.Close();
}

{% endhighlight %}

{% endtabs %}

N> If you want to convert an image instead of a PDF, replace the input stream with the image file (for example, Input.jpg or Input.png). The rest of the code remains unchanged.

## Preserve Scanned Pages as Images

You can use the **PreserveScannedPagesAsImages** property to preserve the original visual appearance of scanned PDFs and image files during PowerPoint conversion. When enabled, scanned pages are rendered as images and inserted directly into the output presentation instead of being processed through OCR.

### Convert Scanned PDF Pages as Images

The following example preserves scanned PDF pages as images while converting them to a PowerPoint presentation:

{% tabs %}

{% highlight c# tabtitle="C#" %}

using System.IO;
using Syncfusion.SmartDataExtractor;
using Syncfusion.Presentation;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Preserve scanned pages as images.
    extractor.PreserveScannedPagesAsImages = true;
    //Convert the PDF into a PowerPoint presentation.
    IPresentation presentation = extractor.ExtractDataAsPresentation(stream);
    //Save the extracted PowerPoint data into an output file.
    using MemoryStream saveStream = new MemoryStream();
    presentation.Save(saveStream);
    presentation.Close();
}

{% endhighlight %}

{% endtabs %}

**Note:** This property is applicable only to scanned PDFs and image inputs. It is ignored for selectable PDFs because selectable PDFs are converted directly into editable PowerPoint presentation content while preserving layout, text, tables, images, and formatting.

## PDF Classification Summary

<table>
  <thead>
    <tr>
      <th><b>Document Type</b></th>
      <th><b>Processing Approach</b></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>All pages contain selectable text and structure</td>
      <td>Direct selectable PDF conversion (No OCR)</td>
    </tr>
    <tr>
      <td>Any page contains only image content</td>
      <td>OCR + ONNX workflow</td>
    </tr>
    <tr>
      <td>PDF contains both selectable and scanned pages</td>
      <td>OCR + ONNX workflow</td>
    </tr>
    <tr>
      <td>Page contains both image and selectable text</td>
      <td>Hybrid processing with OCR enhancement</td>
    </tr>
    <tr>
      <td>Scanned PDF/Image with PreserveScannedPagesAsImages = true</td>
      <td>Pages exported as images without OCR</td>
    </tr>
  </tbody>
</table>

## Supported and Unsupported PDF Elements

The following table lists the PDF elements and their preservation details for selectable and scanned PDFs in the PowerPoint presentation.

<table>
  <thead>
    <tr>
      <th><b>PDF Elements</b></th>
      <th><b>Selectable PDF</b></th>
      <th><b>Scanned PDF</b></th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Paragraph Title, Document Title</td>
      <td>Yes</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td>Text</td>
      <td>Yes</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td>Header</td>
      <td>No (Preserved at the original page position and layout)</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td>Footer</td>
      <td>No (Preserved at the original page position and layout)</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td>Image</td>
      <td>Yes</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td>Table</td>
      <td>Yes</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td>Nested Table</td>
      <td>No (Nested tables are not supported in PowerPoint conversion)</td>
      <td>No (Nested tables are not supported in PowerPoint conversion)</td>
    </tr>
    <tr>
      <td>Text Inline Styles</td>
      <td>Yes (Bold and Italic)</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Subscript and Superscript</td>
      <td>Partial (Visual appearance preserved)</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Underline and Strikethrough</td>
      <td>Partial (Visual appearance preserved as lines)</td>
      <td>No</td>
    </tr>
    <tr>
      <td>List</td>
      <td>No (Converted as line-by-line text)</td>
      <td>No (Converted as line-by-line text)</td>
    </tr>
    <tr>
      <td>Charts and Barcodes</td>
      <td>Yes (Preserved as images)</td>
      <td>Yes (Preserved as images)</td>
    </tr>
    <tr>
      <td>Code blocks</td>
      <td>Yes (Preserved as text)</td>
      <td>Yes (Preserved as text)</td>
    </tr>
    <tr>
      <td>Page Number</td>
      <td>Yes (Preserved as text)</td>
      <td>Yes (Preserved as text)</td>
    </tr>
    <tr>
      <td>Link</td>
      <td>No (Preserved as plain text with color)</td>
      <td>No (Preserved as plain text)</td>
    </tr>
    <tr>
      <td>Text color and Background color</td>
      <td>Yes</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Logo in page header or footer</td>
      <td>Yes</td>
      <td>No</td>
    </tr>
  </tbody>
</table>
