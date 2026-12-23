---
title: Excel to DocLang Conversion in .NET | Syncfusion
description: Learn the current status of Excel to DocLang conversion in the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Excel to DocLang Conversion in .NET

The Syncfusion<sup>®</sup> .NET DocLang Converter does not support Excel to DocLang conversion yet.

The `SourceFormat` enumeration contains the `Excel` value, but it is reserved for a later release. If you pass `SourceFormat.Excel` to the `Convert(Stream, SourceFormat)` method, the method throws a `NotSupportedException`.

The following code snippet shows the exception.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
using (FileStream input = new FileStream("Data/Input.xlsx", FileMode.Open, FileAccess.Read))
{
    try
    {
        converter.Convert(input, SourceFormat.Excel);
    }
    catch (NotSupportedException ex)
    {
        Console.WriteLine("Excel conversion is not supported yet: " + ex.Message);
    }
}

{% endhighlight %}
{% endtabs %}

The converter supports the following input formats:

- [PowerPoint to DocLang](https://help.syncfusion.com/document-processing/doclang-converter/net/powerpoint-to-doclang-conversion)
- [Word to DocLang](https://help.syncfusion.com/document-processing/doclang-converter/net/word-to-doclang-conversion)
