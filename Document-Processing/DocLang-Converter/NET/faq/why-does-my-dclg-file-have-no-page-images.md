---
title: Why a DocLang XML File Has No Page Images in .NET | Syncfusion
description: Learn why a .dclg file does not contain page images and how to get page images with the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Why Does My .dclg File Have No Page Images?

A `.dclg` file contains only the `document.xml` content. It has no place to store page images.

To get page images, save the document as a `.dclx` package. The package stores each page image as `pages/N.png`. Also check that the `IncludePageImages` setting is `true`, which is the default value.

The following code snippet saves the same document in both formats.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");

// The package contains the page images.
document.Save("Output.dclx");

// The XML file does not contain page images.
document.Save("Output.dclg");

{% endhighlight %}
{% endtabs %}

If a `.dclx` package has no image for a page, the converter could not render that page and continued the conversion. On Linux, check that the [native asset packages](https://help.syncfusion.com/document-processing/doclang-converter/net/nuget-packages-required#additional-nuget-packages-required-for-linux) are installed.
