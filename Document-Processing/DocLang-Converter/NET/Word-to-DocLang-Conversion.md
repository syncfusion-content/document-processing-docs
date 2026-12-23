---
title: Convert Word to DocLang in .NET | Syncfusion
description: Learn how to convert a Word document to DocLang from a file, a stream, or an open WordDocument using the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert Word to DocLang in .NET

The Syncfusion<sup>®</sup> .NET DocLang Converter converts a Word document to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`). The converter accepts `.docx`, `.docm`, `.dotx`, `.dotm`, `.doc`, `.dot`, `.rtf`, `.html`, and `.htm` files.

The DocIO layout engine decides the pages. The DocLang pages therefore match the pages of the Word to PDF and Word to image output.

You can pass the document to the `Convert` method in three ways: as a file path, as an open `WordDocument`, or as a stream.

N> Fonts decide page breaks and element positions. The same file can convert differently on a machine that has other fonts. Refer to [Word to image font substitution](https://help.syncfusion.com/document-processing/word/conversions/word-to-image/net/font-substituion-word-to-image) to learn how DocIO replaces missing fonts.

## Convert a Word file

The following code snippet converts Word files to DocLang. The converter selects the format from the file extension. It opens and closes each file itself.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
converter.Convert("Data/Input.docx").Save("Output.dclx");
converter.Convert("Data/Input.rtf").Save("Output-rtf.dclx");
converter.Convert("Data/Input.html").Save("Output-html.dclx");

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
converter.Convert("Data/Input.docx").Save("Output.dclx");
converter.Convert("Data/Input.rtf").Save("Output-rtf.dclx");
converter.Convert("Data/Input.html").Save("Output-html.dclx");

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
converter.Convert("Data/Input.docx").Save("Output.dclx")
converter.Convert("Data/Input.rtf").Save("Output-rtf.dclx")
converter.Convert("Data/Input.html").Save("Output-html.dclx")

{% endhighlight %}
{% endtabs %}

## Convert an open Word document

Use the `Convert(WordDocument)` overload when your application has already opened the document with the Syncfusion<sup>®</sup> DocIO library. The converter lays out the document and converts every page. It does not close the document. Close it yourself.

The following code snippet converts an open Word document.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocIO;
using Syncfusion.DocIO.DLS;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
using (WordDocument wordDocument = new WordDocument("Data/Input.docx", FormatType.Docx))
{
    // The converter does not close the Word document.
    DocLangDocument document = converter.Convert(wordDocument);
    document.Save("Output.dclx");
}

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.DocIO;
using Syncfusion.DocIO.DLS;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
using (WordDocument wordDocument = new WordDocument("Data/Input.docx", FormatType.Docx))
{
    // The converter does not close the Word document.
    DocLangDocument document = converter.Convert(wordDocument);
    document.Save("Output.dclx");
}

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.DocIO
Imports Syncfusion.DocIO.DLS
Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
Using wordDocument As New WordDocument("Data/Input.docx", FormatType.Docx)
    ' The converter does not close the Word document.
    Dim document As DocLangDocument = converter.Convert(wordDocument)
    document.Save("Output.dclx")
End Using

{% endhighlight %}
{% endtabs %}

### Effects on the open document

The conversion changes the `WordDocument` that you pass in, in the following ways:

- The converter lays out tracked changes as accepted and hides comments for the conversion. It restores both settings afterward.
- The converter sorts floating items by z-order and does not restore the previous order. The saved content does not change. Only the order of the floating items changes.
- An unlicensed build adds a trial watermark text box to the document, as the Word to image conversion does.

Do not convert the same `WordDocument` from two threads at the same time.

## Convert a Word stream

Use the `Convert(Stream, SourceFormat)` overload with `SourceFormat.Word` to convert a document from a stream. The converter detects the Word format automatically. It reads the stream and does not close it.

The following code snippet converts a Word stream.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
using (FileStream input = new FileStream("Data/Input.docx", FileMode.Open, FileAccess.Read))
{
    DocLangDocument document = converter.Convert(input, SourceFormat.Word);
    document.Save("Output.dclx");
}

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
using (FileStream input = new FileStream("Data/Input.docx", FileMode.Open, FileAccess.Read))
{
    DocLangDocument document = converter.Convert(input, SourceFormat.Word);
    document.Save("Output.dclx");
}

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.IO
Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
Using input As New FileStream("Data/Input.docx", FileMode.Open, FileAccess.Read)
    Dim document As DocLangDocument = converter.Convert(input, SourceFormat.Word)
    document.Save("Output.dclx")
End Using

{% endhighlight %}
{% endtabs %}

## Settings that affect Word conversion

The following settings change the Word output. Refer to [Configure the conversion settings](https://help.syncfusion.com/document-processing/doclang-converter/net/getting-started#configure-the-conversion-settings) for the full list.

- `Word.IncludeHeaderFooter`: set to `false` to leave out page headers and footers.
- `IncludeMetadata`: set to `true` to add the document title, taken from the document title property or the first heading.
- `IncludePageImages`: set to `false` to skip rendering the page images when you save only `.dclg` files.

## Supported and unsupported content

The following table shows how each kind of Word content appears in the DocLang output.

<table>
<tr>
<th>Source content</th>
<th>DocLang output</th>
</tr>
<tr>
<td><code>Heading 1</code> to <code>Heading 9</code> styles and the <code>Title</code> style</td>
<td>Heading with the same level. The <code>Title</code> style becomes level 1.</td>
</tr>
<tr>
<td>Other paragraphs</td>
<td>Text. The converter drops empty paragraphs.</td>
</tr>
<tr>
<td>Bulleted and numbered lists</td>
<td>List with the marker as laid out, such as <code>1.</code>, <code>a)</code>, or a bullet. A list that continues on the next page keeps its numbering.</td>
</tr>
<tr>
<td>Tables and nested tables</td>
<td>One table for each page fragment, with header rows and merged cells.</td>
</tr>
<tr>
<td>Bold, italic, underline, strikethrough, superscript, subscript, and external hyperlinks</td>
<td>Inline formatting and links.</td>
</tr>
<tr>
<td>Fields</td>
<td>The field result as shown, for example page numbers and table of contents entries.</td>
</tr>
<tr>
<td>Inline and floating pictures</td>
<td>Picture with the image embedded and the alternative text as the description.</td>
</tr>
<tr>
<td>Text boxes and shapes with text</td>
<td>Group with the label <code>textbox</code>.</td>
</tr>
<tr>
<td>Charts</td>
<td>Picture of class <code>chart</code> with its position only. The output contains no title, no image, and no data.</td>
</tr>
<tr>
<td>Headers and footers</td>
<td>Page header and page footer on the furniture layer, as text only. The <code>Word.IncludeHeaderFooter</code> setting controls this content.</td>
</tr>
<tr>
<td>Footnotes and endnotes</td>
<td>Footnote elements after the page body.</td>
</tr>
<tr>
<td>Multi-column sections and paragraphs split across pages</td>
<td>Reading order column by column. The parts of a split paragraph share a thread ID.</td>
</tr>
<tr>
<td>Watermarks, page borders, backgrounds, and comments</td>
<td>Left out.</td>
</tr>
</table>

The converter does not yet convert the following Word content: outline-level headings, `Caption` paragraphs for pictures, right-to-left text, content controls, equations, OLE objects, group shapes, bookmarks and cross-references, and footnotes that continue across pages.

When the converter meets content that it cannot map, it leaves that content out and continues. It does not throw an exception.
