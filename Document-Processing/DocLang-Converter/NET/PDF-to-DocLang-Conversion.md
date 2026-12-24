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

The following code snippet converts a PDF document to DocLang.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();

using (FileStream input = File.OpenRead("Input.pdf"))
using (MemoryStream output = new MemoryStream())
{
    DocLangDocument doclang = converter.Convert(input, SourceFormat.Pdf);
    doclang.Save(output, DocLangFormatType.Dclx);
}

{% endhighlight %}
{% endtabs %}

N> If you want to save the document in DCLG format, use `DocLangFormatType.Dclg` and specify the `.dclg` file extension (for example, `output.dclg`). The rest of the code remains unchanged.
