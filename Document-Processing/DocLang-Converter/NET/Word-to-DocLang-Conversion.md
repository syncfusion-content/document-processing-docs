---
title: Convert Word to DocLang in .NET | Syncfusion
description: Learn how to convert a Word document to DocLang in .NET using the Syncfusion® .NET DocLang Converter and save it as DCLX or DCLG.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert Word to DocLang in .NET

## Overview

The Syncfusion<sup>®</sup> .NET DocLang Converter converts a Word document to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`). The converter preserves the structure of the document, such as paragraphs, tables, and pictures, and the position of each element on its page.

## Convert a Word File

The following code snippet converts a Word document to DocLang.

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

N> If you want to save the document in DCLG format, use `DocLangFormatType.Dclg` and specify the `.dclg` file extension (for example, `output.dclg`). The rest of the code remains unchanged.

## Convert a Word File with Settings

The `converter.Settings.Word.IncludeHeaderFooter` property controls whether the page headers and footers are converted. Set this property to `false` to exclude the header and footer content during conversion. The default value is `true`.

The following code snippet converts a Word document without the header and footer content.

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

## Supported Elements

The following table lists the Word elements and how the converter preserves them.

| Elements | Preservation |
|----------|--------------|
| Para | Preserved |
| Table | Preserved |
| Textbox | Preserved |
| Picture | Preserved |
| Field | Preserved |
| OLE Object | Preserved only as an icon image |
| Footnote | Preserved |
| Inline Content Control | Preserved |
| Symbols | Preserved |
| Chart | Preserved as an image |
| Block Content | Preserved |
| Page Break | Preserved |
| Check Box | Preserved |
