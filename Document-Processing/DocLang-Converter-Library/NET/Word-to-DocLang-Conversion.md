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

The following namespaces are required to compile the code:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.DocIO;
using Syncfusion.DocIO.DLS;
using Syncfusion.DocLangConverter;
{% endhighlight %}
{% endtabs %}

The following code example illustrates how to convert Word document to DocLang by passing a `WordDocument` instance to the `Convert` method.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open the Word document file stream.
using (FileStream inputStream = new FileStream("Data/Input.docx", FileMode.Open, FileAccess.Read))
{
    //Loads an existing Word document.
    using (WordDocument wordDocument = new WordDocument(inputStream, FormatType.Automatic))
    {
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        //Converts the Word document instance to DocLang.
        DocLangDocument doclang = converter.Convert(wordDocument);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}

N> If you want to save the document in DCLG format, use `.dclg` as the output file extension (for example, `Output.dclg`). The rest of the code remains unchanged.

## Convert a Word File with Settings

The converter provides the following setting for Word documents.

**IncludeHeaderFooter**

Set this property to `false` to exclude the page header and footer content during conversion. The default value is `true`.

The following code example illustrates how to convert a Word document without the header and footer content.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open the Word document file stream.
using (FileStream inputStream = new FileStream("Data/Input.docx", FileMode.Open, FileAccess.Read))
{
    //Loads an existing Word document.
    using (WordDocument wordDocument = new WordDocument(inputStream, FormatType.Automatic))
    {
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        converter.Settings.Word.IncludeHeaderFooter = false;
        //Converts the Word document instance to DocLang.
        DocLangDocument doclang = converter.Convert(wordDocument);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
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
