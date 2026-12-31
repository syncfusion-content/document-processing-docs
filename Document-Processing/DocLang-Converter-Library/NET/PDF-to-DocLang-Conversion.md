---
title: Convert PDF to DocLang in .NET | Syncfusion
description: Learn how to convert a PDF document to DocLang in .NET using the Syncfusion® .NET DocLang Converter and save it as DCLX or DCLG.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert PDF to DocLang in .NET

## Overview

The Syncfusion<sup>®</sup> .NET DocLang Converter converts a PDF document to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`).

## Convert a PDF File

The following namespaces are required to compile the code:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.DocLangConverter;
using Syncfusion.Pdf.Parsing;
{% endhighlight %}
{% endtabs %}

The following code example illustrates how to convert PDF document to DocLang by passing a `PdfLoadedDocument` instance to the `Convert` method.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open the PDF document file stream.
using (FileStream inputStream = new FileStream("Data/Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Loads an existing PDF document.
    using (PdfLoadedDocument pdfDocument = new PdfLoadedDocument(inputStream))
    {
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        //Converts the PDF document instance to DocLang.
        DocLangDocument doclang = converter.Convert(pdfDocument);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}

N> If you want to save the document in DCLG format, use `.dclg` as the output file extension (for example, `Output.dclg`). The rest of the code remains unchanged.

## Convert a PDF File with Settings

The converter provides the following setting for PDF documents.

**IncludeHeaderFooter**

Set this property to `false` to convert the text repeated at the top or bottom of the pages as ordinary body text instead of page headers and footers. The default value is `true`.

The following code example illustrates how to convert a PDF document with the repeated text as body text.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open the PDF document file stream.
using (FileStream inputStream = new FileStream("Data/Input.pdf", FileMode.Open, FileAccess.Read))
{
    //Loads an existing PDF document.
    using (PdfLoadedDocument pdfDocument = new PdfLoadedDocument(inputStream))
    {
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        converter.Settings.Pdf.IncludeHeaderFooter = false;
        //Converts the PDF document instance to DocLang.
        DocLangDocument doclang = converter.Convert(pdfDocument);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}
