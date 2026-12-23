---
title: Get Started with .NET DocLang Converter | Syncfusion
description: Learn how to get started with the Syncfusion® .NET DocLang Converter to convert Word, PowerPoint, Excel, and PDF documents to DocLang.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Get Started with .NET DocLang Converter

The Syncfusion<sup>®</sup> .NET DocLang Converter converts Word, PowerPoint, Excel, and PDF documents to DocLang. The following code snippet converts a Word document and saves it in the `.dclx` format.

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

Choose a platform to see the complete steps:

- [ASP.NET Core](https://help.syncfusion.com/document-processing/doclang-converter/net/doclang-converter-in-asp-net-core)
- [Console Application](https://help.syncfusion.com/document-processing/doclang-converter/net/doclang-converter-in-console-application)
