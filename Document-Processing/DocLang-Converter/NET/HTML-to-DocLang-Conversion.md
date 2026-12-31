---
title: Convert HTML to DocLang in .NET | Syncfusion
description: Learn how to convert an HTML document to DocLang in .NET using the Syncfusion® .NET DocLang Converter and save it as DCLX or DCLG.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert HTML to DocLang in .NET

## Overview

The Syncfusion<sup>®</sup> .NET DocLang Converter converts an HTML document to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`). The converter accepts HTML files with the `.html` or `.htm` extension, or an HTML stream with `SourceFormat.HTML`.

## Convert an HTML File

The following code snippet converts an HTML document to DocLang.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();

using (FileStream input = File.OpenRead("Input.html"))
using (MemoryStream output = new MemoryStream())
{
    DocLangDocument doclang = converter.Convert(input, SourceFormat.HTML);
    doclang.Save(output, DocLangFormatType.Dclx);
}

{% endhighlight %}
{% endtabs %}

N> If you want to save the document in DCLG format, use `DocLangFormatType.Dclg` and specify the `.dclg` file extension (for example, `output.dclg`). The rest of the code remains unchanged.

N> The converter provides no HTML-specific conversion settings. The `IncludePageImages` and `IncludeLocations` settings apply to all formats.
