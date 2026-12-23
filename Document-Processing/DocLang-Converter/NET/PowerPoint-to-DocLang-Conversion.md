---
title: Convert PowerPoint to DocLang in .NET | Syncfusion
description: Learn how to convert a PowerPoint presentation to DocLang from a file, a stream, or an open presentation using the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert PowerPoint to DocLang in .NET

The Syncfusion<sup>®</sup> .NET DocLang Converter converts a PowerPoint (`.pptx`) presentation to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`). The converter writes one DocLang page for each slide, in slide order, and separates the pages with page breaks. It converts hidden slides too.

You can pass the presentation to the `Convert` method in three ways: as a file path, as an open `IPresentation`, or as a stream.

## Convert a PowerPoint file

The following code snippet converts a presentation file to DocLang. The converter opens and closes the file itself.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");
document.Save("Output.dclx");

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");
document.Save("Output.dclx");

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
Dim document As DocLangDocument = converter.Convert("Data/Input.pptx")
document.Save("Output.dclx")

{% endhighlight %}
{% endtabs %}

## Convert an open presentation

Use the `Convert(IPresentation)` overload when your application has already opened the presentation with the Syncfusion<sup>®</sup> Presentation library. The converter does not modify the content of the presentation and does not dispose it. Dispose the presentation yourself.

The following code snippet converts an open presentation.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;
using Syncfusion.Presentation;

DocLangConverter converter = new DocLangConverter();
using (IPresentation presentation = Presentation.Open("Data/Input.pptx"))
{
    // The converter does not dispose the presentation.
    DocLangDocument document = converter.Convert(presentation);
    document.Save("Output.dclx");
}

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.DocLangConverter;
using Syncfusion.Presentation;

DocLangConverter converter = new DocLangConverter();
using (IPresentation presentation = Presentation.Open("Data/Input.pptx"))
{
    // The converter does not dispose the presentation.
    DocLangDocument document = converter.Convert(presentation);
    document.Save("Output.dclx");
}

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.DocLangConverter
Imports Syncfusion.Presentation

Dim converter As New DocLangConverter()
Using presentation As IPresentation = Presentation.Open("Data/Input.pptx")
    ' The converter does not dispose the presentation.
    Dim document As DocLangDocument = converter.Convert(presentation)
    document.Save("Output.dclx")
End Using

{% endhighlight %}
{% endtabs %}

N> When page images are enabled, the converter assigns a `PresentationRenderer` to the presentation for the duration of the call. If the presentation had no renderer before the call, the assigned renderer stays set afterward.

## Convert a PowerPoint stream

Use the `Convert(Stream, SourceFormat)` overload with `SourceFormat.PowerPoint` to convert a presentation from a stream. The converter reads the stream and does not close it.

The following code snippet converts a presentation stream and saves the result to an output stream.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
using (FileStream input = new FileStream("Data/Input.pptx", FileMode.Open, FileAccess.Read))
using (FileStream output = new FileStream("Output.dclx", FileMode.Create, FileAccess.Write))
{
    DocLangDocument document = converter.Convert(input, SourceFormat.PowerPoint);
    document.Save(output, DocLangFormatType.Dclx);
}

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
using (FileStream input = new FileStream("Data/Input.pptx", FileMode.Open, FileAccess.Read))
using (FileStream output = new FileStream("Output.dclx", FileMode.Create, FileAccess.Write))
{
    DocLangDocument document = converter.Convert(input, SourceFormat.PowerPoint);
    document.Save(output, DocLangFormatType.Dclx);
}

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.IO
Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
Using input As New FileStream("Data/Input.pptx", FileMode.Open, FileAccess.Read)
    Using output As New FileStream("Output.dclx", FileMode.Create, FileAccess.Write)
        Dim document As DocLangDocument = converter.Convert(input, SourceFormat.PowerPoint)
        document.Save(output, DocLangFormatType.Dclx)
    End Using
End Using

{% endhighlight %}
{% endtabs %}

## Settings that affect PowerPoint conversion

The following settings change the PowerPoint output. Refer to [Configure the conversion settings](https://help.syncfusion.com/document-processing/doclang-converter/net/getting-started#configure-the-conversion-settings) for the full list.

- `Presentation.IncludeSpeakerNotes`: set to `false` to leave out speaker notes.
- `Presentation.IncludeHeaderFooter`: set to `false` to leave out the footer, date, and slide number placeholders.
- `IncludePageImages`: set to `false` to skip rendering the slide images when you save only `.dclg` files.

## Supported and unsupported content

The following table shows how each kind of PowerPoint content appears in the DocLang output.

<table>
<tr>
<th>Source content</th>
<th>DocLang output</th>
</tr>
<tr>
<td>Title placeholder</td>
<td>Heading of level 1.</td>
</tr>
<tr>
<td>Text box, auto shape, or placeholder with text</td>
<td>Text, or a list for bulleted and numbered paragraphs. Lists are nested by indent level.</td>
</tr>
<tr>
<td>Footer, date, and slide number placeholders</td>
<td>Page footer on the furniture layer. The <code>Presentation.IncludeHeaderFooter</code> setting controls this content.</td>
</tr>
<tr>
<td>Table</td>
<td>Table with a header row, first-column header cells, and row and column spans.</td>
</tr>
<tr>
<td>Picture</td>
<td>Picture with the image embedded. The converter detects PNG, JPEG, GIF, BMP, TIFF, EMF, WMF, and SVG images.</td>
</tr>
<tr>
<td>Chart</td>
<td>Picture of class <code>chart</code>, with the chart title as the caption. The output contains no chart image and no chart data.</td>
</tr>
<tr>
<td>SmartArt</td>
<td>Unordered list of the node texts, with the label <code>smartart</code>.</td>
</tr>
<tr>
<td>Group shape</td>
<td>Group that holds the child elements.</td>
</tr>
<tr>
<td>Speaker notes</td>
<td>Text with the label <code>speaker_notes</code> on the furniture layer, without a location. The <code>Presentation.IncludeSpeakerNotes</code> setting controls this content.</td>
</tr>
<tr>
<td>Bold, italic, underline, and external hyperlinks</td>
<td>Inline formatting and links.</td>
</tr>
<tr>
<td>Internal (slide) links</td>
<td>The text is kept and the link is dropped.</td>
</tr>
<tr>
<td>Shapes without text, lines, and connectors</td>
<td>Left out.</td>
</tr>
</table>

When the converter meets content that it cannot map, it leaves that content out and continues. It does not throw an exception.

N> The converter accepts `.pptx` files in the `Convert(string)` overload. Other PowerPoint formats, such as `.ppt`, `.potx`, and `.pptm`, throw a `NotSupportedException`.
