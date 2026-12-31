---
title: Convert PowerPoint to DocLang in .NET | Syncfusion
description: Learn how to convert a PowerPoint presentation to DocLang using the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert PowerPoint to DocLang in .NET

## Overview

The Syncfusion<sup>®</sup> .NET DocLang Converter converts a PowerPoint presentation to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`). The converter preserves the structure of each slide and the position of each element on the slide.

## Convert a PowerPoint File

The following namespaces are required to compile the code:

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.DocLangConverter;
using Syncfusion.Presentation;
{% endhighlight %}
{% endtabs %}

The following code example illustrates how to convert PowerPoint presentation to DocLang by passing an `IPresentation` instance to the `Convert` method.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open the PowerPoint presentation file stream.
using (FileStream inputStream = new FileStream("Data/Input.pptx", FileMode.Open, FileAccess.Read))
{
    //Loads an existing PowerPoint presentation.
    using (IPresentation presentation = Presentation.Open(inputStream))
    {
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        //Converts the presentation instance to DocLang.
        DocLangDocument doclang = converter.Convert(presentation);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}

N> If you want to save the document in DCLG format, use `.dclg` as the output file extension (for example, `Output.dclg`). The rest of the code remains unchanged.

## Convert a PowerPoint File with Settings

The converter provides the following settings for PowerPoint presentations.

**IncludeSpeakerNotes**

Set this property to `false` to exclude the speaker notes during conversion. The default value is `true`.

**IncludeFooter**

Set this property to `false` to exclude the footer, date, and slide number placeholders during conversion. The default value is `true`.

**IncludeHiddenSlides**

Set this property to `true` to include the hidden slides during conversion. The default value is `false`.

The following code example illustrates how to convert a PowerPoint presentation with these settings.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
//Open the PowerPoint presentation file stream.
using (FileStream inputStream = new FileStream("Data/Input.pptx", FileMode.Open, FileAccess.Read))
{
    //Loads an existing PowerPoint presentation.
    using (IPresentation presentation = Presentation.Open(inputStream))
    {
        //Creates an instance of the DocLangConverter.
        DocLangConverter converter = new DocLangConverter();
        converter.Settings.Presentation.IncludeSpeakerNotes = false;
        converter.Settings.Presentation.IncludeFooter = false;
        converter.Settings.Presentation.IncludeHiddenSlides = true;
        //Converts the presentation instance to DocLang.
        DocLangDocument doclang = converter.Convert(presentation);
        //Saves the DocLang document in the DCLX format.
        doclang.Save("Output.dclx");
    }
}
{% endhighlight %}
{% endtabs %}
