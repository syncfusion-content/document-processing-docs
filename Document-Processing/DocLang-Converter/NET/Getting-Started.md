---
title: Get Started with .NET DocLang Converter | Syncfusion
description: Learn how to get started with the Syncfusion® .NET DocLang Converter to convert PDF, Word, Excel, PowerPoint, and HTML documents to DocLang.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Get Started with .NET DocLang Converter

## Introduction

DocLang is a structured document format built for AI. It preserves the headings, lists, tables, and images of a source document, and records where each element appears on the page, so that AI models can work with both the content and the layout. The Syncfusion<sup>®</sup> .NET DocLang Converter converts PDF, Word, Excel, PowerPoint, and HTML documents to DocLang. Refer to [DocLang](https://doclang.ai/) to learn more about the format.

## Required assemblies and NuGet packages

Refer to the [Assemblies Required](/document-processing/doclang-converter/net/assemblies-required) and NuGet Package Required pages to learn about the assemblies and the NuGet packages that your application needs. For example, install the `Syncfusion.DocLangConverter.Net.Core` NuGet package in an ASP.NET Core or console application.

## Key features

- Converts PDF, Word, Excel, PowerPoint, and HTML documents to DocLang.
- Saves the result as a DocLang package (`.dclx`) or as DocLang XML (`.dclg`).
- Preserves the structure of the source document, such as headings, lists, tables, and pictures.
- Supports conversion settings that vary by library and format.
- Converts a file, a stream, or a document instance.

## Supported file formats

| Format | Extensions |
| --- | --- |
| PDF | `.pdf` |
| Word | `.docx`, `.docm`, `.dotx`, `.dotm`, `.doc`, `.dot`, `.rtf` |
| Excel | `.xlsx`, `.xlsm`, `.xltx`, `.xltm`, `.xls` |
| PowerPoint | `.pptx` |
| HTML | `.html`, `.htm` |

## Simple conversion

The following code snippet converts a Word document and saves it in the `.dclx` format.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();

using (FileStream input = File.OpenRead("Input.docx"))
using (MemoryStream output = new MemoryStream())
{
    DocLangDocument doclang = converter.Convert(input, SourceFormat.Word);
    doclang.Save(output, DocLangFormatType.Dclx);
}

{% endhighlight %}
{% endtabs %}

## Convert a Word file with settings

The `converter.Settings.Word.IncludeHeaderFooter` property controls whether the page headers and footers are converted. Set this property to `false` to exclude them. The default value is `true`. The following code snippet converts a Word document without the header and footer content.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();

converter.Settings.Word.IncludeHeaderFooter = false;

using (FileStream input = File.OpenRead("Input.docx"))
using (MemoryStream output = new MemoryStream())
{
    DocLangDocument doclang = converter.Convert(input, SourceFormat.Word);
    doclang.Save(output, DocLangFormatType.Dclx);
}

{% endhighlight %}
{% endtabs %}

Refer to the [PDF](/document-processing/doclang-converter/net/pdf-to-doclang-conversion), [Word](/document-processing/doclang-converter/net/word-to-doclang-conversion), [Excel](/document-processing/doclang-converter/net/excel-to-doclang-conversion), and [PowerPoint](/document-processing/doclang-converter/net/powerpoint-to-doclang-conversion) conversion pages to learn about the settings of each format.

## Convert a protected document to DocLang

Set the `Settings.Password` property to the password of an encrypted source document before you call the `Convert` method. The default value is `null`. The following code snippet converts a password-protected Word document.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();

converter.Settings.Password = "password";

using (FileStream input = File.OpenRead("Input.docx"))
using (MemoryStream output = new MemoryStream())
{
    DocLangDocument doclang = converter.Convert(input, SourceFormat.Word);
    doclang.Save(output, DocLangFormatType.Dclx);
}

{% endhighlight %}
{% endtabs %}

## Convert multiple sample files to DocLang

The following namespaces are required to compile the code:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.DocLangConverter;
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System.IO
Imports Syncfusion.DocLangConverter
{% endhighlight %}

{% endtabs %}

The following code example illustrates how to convert a PDF, Word, Excel, and PowerPoint file to DocLang. The `Convert` method takes the format from the file extension.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
//Creates an instance of the DocLangConverter.
DocLangConverter converter = new DocLangConverter();
//Converts the PDF document to DocLang and saves it to the file system.
converter.Convert("Input.pdf").Save("PDF.dclx");
//Converts the Word document to DocLang and saves it to the file system.
converter.Convert("Input.docx").Save("Word.dclx");
//Converts the Excel workbook to DocLang and saves it to the file system.
converter.Convert("Input.xlsx").Save("Excel.dclx");
//Converts the PowerPoint presentation to DocLang and saves it to the file system.
converter.Convert("Input.pptx").Save("PowerPoint.dclx");
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Creates an instance of the DocLangConverter.
Dim converter As New DocLangConverter()
'Converts the PDF document to DocLang and saves it to the file system.
converter.Convert("Input.pdf").Save("PDF.dclx")
'Converts the Word document to DocLang and saves it to the file system.
converter.Convert("Input.docx").Save("Word.dclx")
'Converts the Excel workbook to DocLang and saves it to the file system.
converter.Convert("Input.xlsx").Save("Excel.dclx")
'Converts the PowerPoint presentation to DocLang and saves it to the file system.
converter.Convert("Input.pptx").Save("PowerPoint.dclx")
{% endhighlight %}

{% endtabs %}

## Convert a document instance to DocLang

The `Convert` method also accepts a loaded document instance. The converter does not dispose or modify the instance. The following namespaces are required to compile the code:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.DocIO.DLS;
using Syncfusion.DocLangConverter;
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports Syncfusion.DocIO.DLS
Imports Syncfusion.DocLangConverter
{% endhighlight %}

{% endtabs %}

The following code example illustrates how to convert a Word document instance to DocLang in the `.dclx` format.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
//Creates an instance of the DocLangConverter.
DocLangConverter converter = new DocLangConverter();
//Loads an existing Word document.
using (WordDocument wordDocument = new WordDocument("Input.docx"))
{
    //Converts the Word document instance to DocLang.
    DocLangDocument doclang = converter.Convert(wordDocument);
    //Saves the DocLang document in the DCLX format.
    doclang.Save("Output.dclx");
}
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Creates an instance of the DocLangConverter.
Dim converter As New DocLangConverter()
'Loads an existing Word document.
Using wordDocument As New WordDocument("Input.docx")
    'Converts the Word document instance to DocLang.
    Dim doclang As DocLangDocument = converter.Convert(wordDocument)
    'Saves the DocLang document in the DCLX format.
    doclang.Save("Output.dclx")
End Using
{% endhighlight %}

{% endtabs %}

## Frequently Asked Questions

Refer to the [DocLang FAQ](https://doclang.ai/) for common questions about the DocLang format, and to the FAQ topics in this documentation for questions about the converter, such as [Can I convert many files in parallel?](/document-processing/doclang-converter/net/faq/can-i-convert-many-files-in-parallel).

Choose a platform to see the complete steps:

- [ASP.NET Core](/document-processing/doclang-converter/net/doclang-converter-in-asp-net-core)
- [Console Application](/document-processing/doclang-converter/net/doclang-converter-in-console-application)
