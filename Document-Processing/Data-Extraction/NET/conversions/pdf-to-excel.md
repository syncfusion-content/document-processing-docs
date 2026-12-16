---
title: Convert PDF to Excel in .NET Smart Data Extractor |Syncfusion
description: Extract structured data from PDF documents and images into Excel file using Smart Data Extractor in .NET applications.
platform: document-processing
control: SmartDataExtractor
documentation: UG
keywords: Assemblies
---

# Convert PDF to Excel in .NET Smart Data Extractor

Excel (XLSX) is a spreadsheet format used to organize, analyze, and edit data. The Syncfusion® Smart Data Extractor library converts PDF files and images to Excel in .NET, so you can work with extracted text, tables, and images.

## Assemblies and NuGet packages required

Refer to the following links for the assemblies and NuGet packages required based on your target platform to convert PDF or Image as an Excel file using the Syncfusion® Smart Data Extractor library.

* [PDF to Excel Conversion assemblies](/document-processing/data-extraction/net/Assemblies-required)
* [PDF to Excel Conversion NuGet packages](/document-processing/data-extraction/net/Nuget-packages-required)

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

In these scenarios, Smart Data Extractor automatically performs OCR and ONNX-based layout analysis to recognize text, tables, and document structure before generating the Excel workbook.

N> Even if most pages contain selectable text, the presence of a single scanned page causes the entire document to be processed using the OCR-based workflow to ensure consistent conversion results.

## Extract data as Excel from PDF or Image

The **Smart Data Extractor** enables you to process PDF documents or scanned images and export the structured content as **Excel (XLSX DOM)**.

This section covers two scenarios:

- Extracting data as Excel from a PDF document.
- Extracting data as Excel from an image.

## Extract Data as Excel from PDF

To extract structured data from a PDF document using the **ExtractDataAsExcel** method of the [DataExtractor](https://help.syncfusion.com/cr/document-processing/Syncfusion.SmartDataExtractor.DataExtractor.html) class, refer to the following code example:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.SmartDataExtractor;
using Syncfusion.XlsIO;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Extract data as Excel.
    IWorkbook excel = extractor.ExtractDataAsExcel(stream);
    //Save the extracted Excel data into an output file.
    excel.SaveAs("Output.xlsx");
    excel.Close();
}
{% endhighlight %}
{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Data-Extraction/Smart-Data-Extractor/Convert-data-as-Excel-from-PDF/.NET).

## Extract Data as Excel from Image

To extract structured data from an image file using the **ExtractDataAsExcel** method of the **DataExtractor** class, refer to the following code example:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.SmartDataExtractor;
using Syncfusion.XlsIO;

//Open the input image file as a stream.
using (FileStream stream = new FileStream("Input.png", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Extract data as Excel.
    IWorkbook excel = extractor.ExtractDataAsExcel(stream);
    //Save the extracted Excel data into an output file.
    excel.SaveAs("Output.xlsx");
    excel.Close();
}
{% endhighlight %}
{% endtabs %}


## Convert a range of PDF pages to Excel

To convert a specific range of PDF pages from the PDF document into Excel by using the **ExtractDataAsExcel** method of the [DataExtractor](https://help.syncfusion.com/cr/document-processing/Syncfusion.SmartDataExtractor.DataExtractor.html) class, refer to the following code example:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.SmartDataExtractor;
using Syncfusion.XlsIO;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Set the page range for conversion (example: pages 2 to 4).
    extractor.PageRange = new int[,] { { 2, 4 } };
    //Extract data from the selected pages as Excel.
    IWorkbook excel = extractor.ExtractDataAsExcel(stream);
    //Save the extracted Excel data into an output file.
    excel.SaveAs("Output.xlsx");
    excel.Close();
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.SmartDataExtractor;
using Syncfusion.XlsIO;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Set the page range for conversion (example: pages 2 to 4).
    extractor.PageRange = new int[,] { { 2, 4 } };
    //Extract data from the selected pages as Excel.
    IWorkbook excel = extractor.ExtractDataAsExcel(stream);
    //Save the extracted Excel data into an output file.
    excel.SaveAs("Output.xlsx");
    excel.Close();
}

{% endhighlight %}

{% endtabs %}

N> If you want to convert an image instead of a PDF, replace the input stream with the image file (for example, *Input.jpg* or *Input.png*). The rest of the code remains 

## Preserve Scanned Pages as Images

You can use the **PreserveScannedPagesAsImages** property to preserve the original visual appearance of scanned PDFs and image files during Excel conversion. When enabled, scanned pages are rendered as images and inserted directly into the output Excel workbook instead of being processed through OCR.

### Convert Scanned PDF Pages as Images

The following example preserves scanned PDF pages as images while converting them to an Excel workbook:

{% tabs %}

{% highlight c# tabtitle="C#" %}

using System.IO;
using Syncfusion.SmartDataExtractor;
using Syncfusion.XlsIO;

//Open the input PDF file as a stream.
using (FileStream stream = new FileStream("Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Initialize the Data Extractor.
    DataExtractor extractor = new DataExtractor();
    //Preserve scanned pages as images.
    extractor.PreserveScannedPagesAsImages = true;
    //Extract data as Excel.
    IWorkbook excel = extractor.ExtractDataAsExcel(stream);
    //Save the extracted Excel data into an output file.
    excel.SaveAs("Output.xlsx");
    excel.Close();
}

{% endhighlight %}

{% endtabs %}

N> This property is applicable only to scanned PDFs and image inputs. It is ignored for selectable PDFs because selectable PDFs are converted directly into editable Excel content while preserving layout, text, tables, images, and formatting.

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

The following table lists the PDF elements and their preservation details in the Excel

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
      <td>Yes (Preserved as text)</td>
      <td>Yes (Preserved as text)</td>
    </tr>
    <tr>
      <td>Footer</td>
      <td>Yes (Preserved as text)</td>
      <td>Yes (Preserved as text)</td>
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
      <td>No</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Text Inline Styles</td>
      <td>Yes (Bold and Italic)</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Subscript and Superscript</td>
      <td>No (Preserved as plain text)</td>
      <td>No</td>
    </tr>
    <tr>
      <td>Underline and Strikethrough</td>
      <td>No</td>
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