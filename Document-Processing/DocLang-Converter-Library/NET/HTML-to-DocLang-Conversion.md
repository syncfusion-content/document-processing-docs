---
title: Convert HTML to DocLang in .NET | Syncfusion
description: Learn how to convert an HTML document to DocLang in .NET using the Syncfusion® .NET DocLang Converter and save it as DCLX or DCLG.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert HTML to DocLang in .NET

## Overview

The Syncfusion<sup>®</sup> .NET DocLang Converter converts HTML content to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`). Load the HTML file into a `WordDocument` instance and pass the instance to the `Convert` method.

## Convert an HTML File

The following namespaces are required to compile the code:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.DocIO;
using Syncfusion.DocIO.DLS;
using Syncfusion.DocLangConverter;
{% endhighlight %}
{% endtabs %}

The following code example illustrates how to convert an HTML document to DocLang by passing a `WordDocument` instance that loads the HTML content to the `Convert` method.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open the HTML file stream.
using (FileStream inputStream = new FileStream("Data/Input.html", FileMode.Open, FileAccess.Read))
{
    //Loads the HTML file into a Word document instance.
    using (WordDocument wordDocument = new WordDocument(inputStream, FormatType.Html))
    {
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        //Converts the HTML content to DocLang.
        DocLangDocument doclang = converter.Convert(wordDocument);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}

N> If you want to save the document in DCLG format, use `.dclg` as the output file extension (for example, `Output.dclg`). The rest of the code remains unchanged.

N> The converter has no HTML-specific conversion settings. The `IncludePageImages` and `IncludeLocations` settings apply to all formats. Refer to the [Getting Started](/document-processing/doclang-converter-library/net/getting-started#convert-a-document-with-conversion-settings) page.
