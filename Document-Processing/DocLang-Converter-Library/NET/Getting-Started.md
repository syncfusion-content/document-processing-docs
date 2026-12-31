---
title: Get Started with .NET DocLang Converter Library | Syncfusion
description: Learn how to get started with the Syncfusion® .NET DocLang Converter Library to convert PDF, Word, Excel, PowerPoint, and HTML documents to DocLang.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Get Started with .NET DocLang Converter Library

## Introduction

[DocLang](https://doclang.ai/) is a structured document format built for AI. It preserves the headings, lists, tables, and images of a source document, and records where each element appears on the page, so that AI models can work with both the content and the layout. The Syncfusion<sup>®</sup> .NET DocLang Converter Library converts PDF, Word, Excel, PowerPoint, and HTML documents to DocLang.

## Assemblies and NuGet packages required

Refer to the following links for the assemblies and NuGet packages required based on your platform to convert a document to DocLang.

* [DocLang Converter assemblies](/document-processing/doclang-converter-library/net/assemblies-required)
* [DocLang Converter NuGet packages](/document-processing/doclang-converter-library/net/nuget-packages-required)

## Key Features

* Convert [PDF documents to DocLang](/document-processing/doclang-converter-library/net/pdf-to-doclang-conversion) and save them as a `.dclx` package or `.dclg` XML.
* Convert [Word documents to DocLang](/document-processing/doclang-converter-library/net/word-to-doclang-conversion) while preserving paragraphs, tables, pictures, and other elements.
* Convert [Excel workbooks to DocLang](/document-processing/doclang-converter-library/net/excel-to-doclang-conversion) with control over hidden sheets, hidden rows and columns, and sheet names.
* Convert [PowerPoint presentations to DocLang](/document-processing/doclang-converter-library/net/powerpoint-to-doclang-conversion) with control over speaker notes, footers, and hidden slides.
* Convert [HTML documents to DocLang](/document-processing/doclang-converter-library/net/html-to-doclang-conversion) and save them as a `.dclx` package or `.dclg` XML.
* Control the output with [conversion settings](#convert-a-document-with-conversion-settings), such as element locations and page images.
* Convert a [protected document](#convert-a-protected-document-to-doclang) by setting its password.
* Convert a [document instance](#convert-a-document-instance-to-doclang) without saving it to a file first.

## Supported File Formats

| Format | Extensions |
| --- | --- |
| PDF | `.pdf` |
| Word | `.docx`, `.docm`, `.dotx`, `.dotm`, `.doc`, `.dot`, `.rtf` |
| Excel | `.xlsx`, `.xlsm`, `.xltx`, `.xltm`, `.xls` |
| PowerPoint | `.pptx` |
| HTML | `.html`, `.htm` |

## Convert a Word document to DocLang

The following namespaces are required to compile the code:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.DocLangConverter;
{% endhighlight %}
{% endtabs %}

The following code example illustrates how to convert a Word document to DocLang and save it in the `.dclx` format.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Creates an instance of the DocLangConverter.
DocLangConverter converter = new DocLangConverter();
//Open the Word document file stream.
using (FileStream inputStream = new FileStream("Data/Input.docx", FileMode.Open, FileAccess.Read))
{
    //Converts the Word document to DocLang.
    DocLangDocument doclang = converter.Convert(inputStream, SourceFormat.Word);
    //Saves the DocLang document in the DCLX format.
    doclang.Save("Output.dclx");
}
{% endhighlight %}
{% endtabs %}

## Convert a document with conversion settings

The `DocLangConverter.Settings` property controls how the source document is converted. The following settings apply to all formats.

**IncludeLocations**

Set this property to `false` to omit the position of each element in the `.dclx` and `.dclg` output. The default value is `true`.

**IncludePageImages**

Set this property to `false` to omit the page images from the `.dclx` package. The default value is `true`. This setting has no effect on `.dclg` files, because they do not contain page images.

The following code example illustrates how to convert a Word document without element locations and page images.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Creates an instance of the DocLangConverter.
DocLangConverter converter = new DocLangConverter();
//Omits the element locations and the page images from the output.
converter.Settings.IncludeLocations = false;
converter.Settings.IncludePageImages = false;
//Open the Word document file stream.
using (FileStream inputStream = new FileStream("Data/Input.docx", FileMode.Open, FileAccess.Read))
{
    //Converts the Word document to DocLang.
    DocLangDocument doclang = converter.Convert(inputStream, SourceFormat.Word);
    //Saves the DocLang document in the DCLX format.
    doclang.Save("Output.dclx");
}
{% endhighlight %}
{% endtabs %}

Each format also has its own settings. Refer to the [PDF](/document-processing/doclang-converter-library/net/pdf-to-doclang-conversion#convert-a-pdf-file-with-settings), [Word](/document-processing/doclang-converter-library/net/word-to-doclang-conversion#convert-a-word-file-with-settings), [Excel](/document-processing/doclang-converter-library/net/excel-to-doclang-conversion#convert-an-excel-file-with-settings), and [PowerPoint](/document-processing/doclang-converter-library/net/powerpoint-to-doclang-conversion#convert-a-powerpoint-file-with-settings) conversion pages to learn about them.

## Convert a protected document to DocLang

Set the `Settings.Password` property to the password of an encrypted source document before you call the `Convert` method. The default value is `null`. The following code example illustrates how to convert a password-protected Word document.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Creates an instance of the DocLangConverter.
DocLangConverter converter = new DocLangConverter();
//Sets the password of the protected document.
converter.Settings.Password = "password";
//Open the protected Word document file stream.
using (FileStream inputStream = new FileStream("Data/Protected.docx", FileMode.Open, FileAccess.Read))
{
    //Converts the protected Word document to DocLang.
    DocLangDocument doclang = converter.Convert(inputStream, SourceFormat.Word);
    //Saves the DocLang document in the DCLX format.
    doclang.Save("Output.dclx");
}
{% endhighlight %}
{% endtabs %}

## Convert multiple sample files to DocLang

The `Convert` method takes the format from the file extension. The following code example illustrates how to convert a PDF, Word, Excel, and PowerPoint file to DocLang.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Creates an instance of the DocLangConverter.
DocLangConverter converter = new DocLangConverter();
//Converts the PDF document to DocLang and saves it to the file system.
converter.Convert("Data/Input.pdf").Save("PDF.dclx");
//Converts the Word document to DocLang and saves it to the file system.
converter.Convert("Data/Input.docx").Save("Word.dclx");
//Converts the Excel workbook to DocLang and saves it to the file system.
converter.Convert("Data/Input.xlsx").Save("Excel.dclx");
//Converts the PowerPoint presentation to DocLang and saves it to the file system.
converter.Convert("Data/Input.pptx").Save("PowerPoint.dclx");
{% endhighlight %}
{% endtabs %}

## Convert a document instance to DocLang

The `Convert` method also accepts a loaded document instance. The converter does not dispose or modify the instance. The following namespaces are required to compile the code:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.DocIO;
using Syncfusion.DocIO.DLS;
using Syncfusion.DocLangConverter;
{% endhighlight %}
{% endtabs %}

The following code example illustrates how to convert a Word document instance to DocLang in the `.dclx` format.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Creates an instance of the DocLangConverter.
DocLangConverter converter = new DocLangConverter();
//Open the Word document file stream.
using (FileStream inputStream = new FileStream("Data/Input.docx", FileMode.Open, FileAccess.Read))
{
    //Loads an existing Word document.
    using (WordDocument wordDocument = new WordDocument(inputStream, FormatType.Automatic))
    {
        //Converts the Word document instance to DocLang.
        DocLangDocument doclang = converter.Convert(wordDocument);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}

## Frequently Asked Questions

* [Can I convert DocLang back to Word or PowerPoint?](/document-processing/doclang-converter-library/net/faq/can-i-convert-doclang-back-to-word-or-powerpoint)
* [Can I convert .ppt files?](/document-processing/doclang-converter-library/net/faq/can-i-convert-ppt-files)
* [Can I convert many files in parallel?](/document-processing/doclang-converter-library/net/faq/can-i-convert-many-files-in-parallel)
* [Why does my .dclg file have no page images?](/document-processing/doclang-converter-library/net/faq/why-does-my-dclg-file-have-no-page-images)
* [Why does the output differ between Windows and Linux?](/document-processing/doclang-converter-library/net/faq/why-does-the-output-differ-between-windows-and-linux)
* [Why did the conversion succeed but some content is missing?](/document-processing/doclang-converter-library/net/faq/why-is-some-content-missing-after-conversion)

## See also

* [DocLang format](https://doclang.ai/)
* [DocLang viewer](https://doclang.ai/viewer/)
* [Convert PDF to DocLang](/document-processing/doclang-converter-library/net/pdf-to-doclang-conversion)
* [Convert Word to DocLang](/document-processing/doclang-converter-library/net/word-to-doclang-conversion)
* [Convert Excel to DocLang](/document-processing/doclang-converter-library/net/excel-to-doclang-conversion)
* [Convert PowerPoint to DocLang](/document-processing/doclang-converter-library/net/powerpoint-to-doclang-conversion)
* [Convert HTML to DocLang](/document-processing/doclang-converter-library/net/html-to-doclang-conversion)

Choose a platform to see the complete steps:

* [ASP.NET Core](/document-processing/doclang-converter-library/net/doclang-converter-in-asp-net-core)
* [Console Application](/document-processing/doclang-converter-library/net/doclang-converter-in-console-application)
