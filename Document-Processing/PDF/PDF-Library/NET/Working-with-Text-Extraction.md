---
title: Text Extraction in .NET PDF Library | Syncfusion
description: Learn how to extract text and its bounds from a page or the entire PDF document using the Syncfusion .NET PDF Library.
platform: document-processing
control: PDF
documentation: UG
appliesto: Document SDK
---
# Text Extraction in .NET PDF Library

Essential<sup>&reg;</sup> PDF allows you to extract the text from a particular page or the entire PDF document. The extracted text can include the line, word, and glyph details, along with the font, color, and bounding-rectangle information needed for redaction, search, indexing, and accessibility scenarios.

Watch the following video for a quick overview of extracting text from a PDF document in .NET using the PDF Library.
{% youtube "https://www.youtube.com/watch?v=CB4tQC-LhUU" %}

## Working with basic text extraction

You can extract the text from a page by using the [ExtractText](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfPageBase.html#Syncfusion_Pdf_PdfPageBase_ExtractText) method in the [PdfPageBase](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfPageBase.html) class. The method returns the visible text as a single string. The text is returned in the order in which it is written in the document stream, which may not match the visual reading order shown in a PDF reader application.

The following code snippet explains how to extract the text from a page.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Text%20Extraction/Extract-the-texts-from-a-page-in-the-PDF-document/.NET/Extract-the-texts-from-a-page-in-the-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Load the PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Load the first page.
PdfPageBase page = loadedDocument.Pages[0];

//Extract text from first page.
string extractedText = page.ExtractText();
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Load the first page.
PdfPageBase page = loadedDocument.Pages[0];

//Extract text from first page.
string extractedText = page.ExtractText();
//Close the document
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing

'Load an existing PDF.
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
'Load the first page.
Dim page As PdfPageBase = loadedDocument.Pages(0)

'Extract the text from the first page.
Dim extractedText As String = page.ExtractText()
'Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Text%20Extraction/Extract-the-texts-from-a-page-in-the-PDF-document/).

N> In this method, the text is extracted in the order in which it is written in the document stream and may not be in the order in which it is viewed in the PDF reader application.
N> Extracting text from the PDF document pages does not load the entire document content into memory.

The following code illustrates how to extract the text from the entire PDF document:

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Text%20Extraction/Extract-text-from-the-entire-PDF-document/.NET/Extract-text-from-the-entire-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Load the PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Load the page collection.
PdfLoadedPageCollection loadedPages = loadedDocument.Pages;

string extractedText = string.Empty;
//Extract text from each page of the loaded PDF document.
foreach (PdfLoadedPage loadedPage in loadedPages)
{
    extractedText += loadedPage.ExtractText();
}
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

// Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
// Load the page collection.
PdfLoadedPageCollection loadedPages = loadedDocument.Pages;

string extractedText = string.Empty;
// Extract text from each page of the loaded PDF document.
foreach (PdfLoadedPage loadedPage in loadedPages)
{
    extractedText += loadedPage.ExtractText();
}
// Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing

' Load an existing PDF document.
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
' Load the page collection.
Dim loadedPages As PdfLoadedPageCollection = loadedDocument.Pages

Dim extractedText As String = String.Empty
' Extract text from each page of the loaded PDF document.
For Each loadedPage As PdfLoadedPage In loadedPages
    extractedText &= loadedPage.ExtractText()
Next loadedPage
' Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Text%20Extraction/Extract-text-from-the-entire-PDF-document/).

## Working with layout-based text extraction

You can extract text from a PDF page while preserving its visual layout by using the [ExtractText(bool)](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfPageBase.html#Syncfusion_Pdf_PdfPageBase_ExtractText_System_Boolean_) overload. Pass `true` to extract text in the same order as displayed in the reader application; pass `false` (the default) to use the underlying stream order.

Refer to the following code snippet to extract the text with layout.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Text%20Extraction/Extract-the-text-with-layout-in-a-PDF-document/.NET/Extract-the-text-with-layout-in-a-PDF-document/Program.cs" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Load the PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Load the first page.
PdfPageBase page = loadedDocument.Pages[0];

//Extract text from the first page in the displayed layout.
string extractedText = page.ExtractText(true);
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Load the first page.
PdfPageBase page = loadedDocument.Pages[0];

//Extract text from the first page in the displayed layout.
string extractedText = page.ExtractText(true);
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing

' Load an existing PDF.
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
' Load the first page.
Dim page As PdfPageBase = loadedDocument.Pages(0)
' Extract text from the first page in the displayed layout.
Dim extractedText As String = page.ExtractText(True)
' Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Text%20Extraction/Extract-the-text-with-layout-in-a-PDF-document/).

N> Layout-based text extraction may take additional processing time when compared to the normal extraction mode.

## Text Extraction with bounds

The bounds-based text extraction API returns the bounding rectangle, content, and font details for each line, word, or glyph in the page. Use the API that matches your target framework:

* In .NET Core, use the `TextLineCollection` overloads.
* In .NET Framework (Windows Forms, WPF), use the `TextLines` / `List<TextLine>` overloads.

### Working with Lines

You can get the lines and their properties that contain text by using [TextLine](https://help.syncfusion.com/cr/xamarin/Syncfusion.Pdf.TextLine.html). Each `TextLine` exposes a `Bounds` rectangle, a `Text` string, and a `WordCollection` list of `TextWord` objects.

Refer to the following code sample.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Text%20Extraction/Extract-each-lines-from-an-existing-PDF-document/.NET/Extract-each-lines-from-an-existing-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

// Load the existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
// Get the first page of the loaded PDF document.
PdfPageBase page = loadedDocument.Pages[0];
TextLineCollection lineCollection = new TextLineCollection();

// Extract text from the first page.
string extractedText = page.ExtractText(out lineCollection);
// Get each line from the collection.
foreach (TextLine line in lineCollection.TextLine)
{
    // Get the bounds of the line.
    RectangleF lineBounds = line.Bounds;
    // Get the text in the line.
    string text = line.Text;
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using System.Drawing;

// Load the existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
// Get the first page of the loaded PDF document.
PdfPageBase page = loadedDocument.Pages[0];
TextLines lineCollection = new TextLines();

// Extract text from the first page.
string extractedText = page.ExtractText(out lineCollection);
// Get a specific line from the collection.
TextLine line = lineCollection[0];
// Get the bounds of the line.
RectangleF lineBounds = line.Bounds;
// Get the text in the line.
string text = line.Text;

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing
Imports System.Drawing

' Load the existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")
' Get the first page of the loaded PDF document.
Dim page As PdfPageBase = loadedDocument.Pages(0)
Dim lineCollection As TextLines = New TextLines()

' Extract text from the first page.
Dim extractedText As String = page.ExtractText(lineCollection)
' Get a specific line from the collection.
Dim line As TextLine = lineCollection(0)
' Get the bounds of the line.
Dim lineBounds As RectangleF = line.Bounds
' Get the text in the line.
Dim text As String = line.Text

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Text%20Extraction/Extract-each-lines-from-an-existing-PDF-document).

### Working with words

You can get the single word and its properties by using [TextWord](https://help.syncfusion.com/cr/xamarin/Syncfusion.Pdf.TextWord.html). Each `TextWord` exposes the bounds, text, and a `Glyphs` collection of `TextGlyph` objects.

Refer to the following code sample.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Text%20Extraction/Extract-collection-of-words-from-PDF-document/.NET/Extract-collection-of-words-from-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

// Load the existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
// Get the first page of the loaded PDF document.
PdfPageBase page = loadedDocument.Pages[0];
TextLineCollection lineCollection = new TextLineCollection();

// Extract text from the first page.
string extractedText = page.ExtractText(out lineCollection);
// Get each line from the collection.
foreach (TextLine line in lineCollection.TextLine)
{
    // Get the bounds of the line.
    RectangleF lineBounds = line.Bounds;
    // Get the text in the line.
    string text = line.Text;
    // Get the collection of words in the line.
    List<TextWord> textWordCollection = line.WordCollection;
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using System.Drawing;

// Load the existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
// Get the first page of the loaded PDF document.
PdfPageBase page = loadedDocument.Pages[0];
TextLines lineCollection = new TextLines();

// Extract text from the first page.
string extractedText = page.ExtractText(out lineCollection);
// Get a specific line from the collection.
TextLine line = lineCollection[0];
// Get the bounds of the line.
RectangleF lineBounds = line.Bounds;
// Get the text in the line.
string text = line.Text;
// Get the collection of words in the line.
List<TextWord> textWordCollection = line.WordCollection;

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing
Imports System.Drawing

' Load the existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")
' Get the first page of the loaded PDF document.
Dim page As PdfPageBase = loadedDocument.Pages(0)
Dim lineCollection As TextLines = New TextLines()

' Extract text from the first page.
Dim extractedText As String = page.ExtractText(lineCollection)
' Get a specific line from the collection.
Dim line As TextLine = lineCollection(0)
' Get the bounds of the line.
Dim lineBounds As RectangleF = line.Bounds
' Get the text in the line.
Dim text As String = line.Text
' Get the collection of words in the line.
Dim textWordCollection As List(Of TextWord) = line.WordCollection

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Text%20Extraction/Extract-collection-of-words-from-PDF-document/).

### Working with characters

You can retrieve a single glyph (character) and its properties, including bounds, font name, font size, font style, and text color, using the [TextGlyph](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.TextGlyph.html) class. Each `TextGlyph` is exposed through the `Glyphs` collection of a `TextWord`.

Refer to the code sample below.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Text%20Extraction/Get-text-glyph-details-from-extract-text/.NET/Get-text-glyph-details-from-extract-text/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

// Load the existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
// Get the first page of the loaded PDF document.
PdfPageBase page = loadedDocument.Pages[0];
TextLineCollection lineCollection = new TextLineCollection();

// Extract text from the first page.
string extractedText = page.ExtractText(out lineCollection);
// Get a specific line from the collection.
TextLine line = lineCollection.TextLine[0];
// Get the collection of words in the line.
List<TextWord> textWordCollection = line.WordCollection;
// Get a word from the collection using an index.
TextWord textWord = textWordCollection[0];
// Get the glyph details of the word.
List<TextGlyph> textGlyphCollection = textWord.Glyphs;

// Get a character from the word.
TextGlyph textGlyph = textGlyphCollection[0];
// Get the bounds of the character.
RectangleF glyphBounds = textGlyph.Bounds;
// Get the font name of the character.
string glyphFontName = textGlyph.FontName;
// Get the font size of the character.
float glyphFontSize = textGlyph.FontSize;
// Get the font style of the character.
FontStyle glyphFontStyle = textGlyph.FontStyle;
// Get the character in the word.
char glyphText = textGlyph.Text;
// Get the color of the character.
Color glyphColor = textGlyph.TextColor;

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using System.Drawing;

// Load the existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
// Get the first page of the loaded PDF document.
PdfPageBase page = loadedDocument.Pages[0];
TextLines lineCollection = new TextLines();

// Extract text from the first page.
string extractedText = page.ExtractText(out lineCollection);
// Get a specific line from the collection.
TextLine line = lineCollection[0];
// Get the collection of words in the line.
List<TextWord> textWordCollection = line.WordCollection;
// Get a word from the collection using an index.
TextWord textWord = textWordCollection[0];
// Get the glyph details of the word.
List<TextGlyph> textGlyphCollection = textWord.Glyphs;

// Get a character from the word.
TextGlyph textGlyph = textGlyphCollection[0];
// Get the bounds of the character.
RectangleF glyphBounds = textGlyph.Bounds;
// Get the font name of the character.
string glyphFontName = textGlyph.FontName;
// Get the font size of the character.
float glyphFontSize = textGlyph.FontSize;
// Get the font style of the character.
FontStyle glyphFontStyle = textGlyph.FontStyle;
// Get the character in the word.
char glyphText = textGlyph.Text;
// Get the color of the character.
Color glyphColor = textGlyph.TextColor;

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing
Imports System.Drawing

' Load the existing PDF document.
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
' Get the first page of the loaded PDF document.
Dim page As PdfPageBase = loadedDocument.Pages(0)
Dim lineCollection As New TextLines()

' Extract text from the first page.
Dim extractedText As String = page.ExtractText(lineCollection)
' Get a specific line from the collection.
Dim line As TextLine = lineCollection(0)
' Get the collection of words in the line.
Dim textWordCollection As List(Of TextWord) = line.WordCollection
' Get a word from the collection using an index.
Dim textWord As TextWord = textWordCollection(0)
' Get the glyph details of the word.
Dim textGlyphCollection As List(Of TextGlyph) = textWord.Glyphs

' Get a character from the word.
Dim textGlyph As TextGlyph = textGlyphCollection(0)
' Get the bounds of the character.
Dim glyphBounds As RectangleF = textGlyph.Bounds
' Get the font name of the character.
Dim glyphFontName As String = textGlyph.FontName
' Get the font size of the character.
Dim glyphFontSize As Single = textGlyph.FontSize
' Get the font style of the character.
Dim glyphFontStyle As FontStyle = textGlyph.FontStyle
' Get the character in the word.
Dim glyphText As Char = textGlyph.Text
' Get the color of the character.
Dim glyphColor As Color = textGlyph.TextColor

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Text%20Extraction/Get-text-glyph-details-from-extract-text/).

N> In .NET Framework, use the `ExtractText(out List<TextData>)` or `ExtractText(out List<TextLine>)` method to extract text with metadata from a PDF.
N> For .NET Core, the equivalent method is `ExtractText(out TextLineCollection)`, which provides a unified structure for handling the extracted text data.

### Retrieving character glyph bounding boxes with ExtractText

Use the `GlyphBox` property of [TextGlyph](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.TextGlyph.html) to retrieve a character's font-metric bounding box when extracting text with line information. Access each glyph through the line's `WordCollection` and the word's `Glyphs` collection. No additional option is required to populate `GlyphBox`.

`GlyphBox` returns a `RectangleF` in page points, using the same coordinate origin as `Bounds`. It represents the font's ascender-to-descender area across the glyph's advance width, not a tight rectangle around the visible character outline. Use it to inspect character placement while keeping the existing `Bounds` values available.

The following example retrieves the glyph boxes of the text on the first page.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
PdfPageBase page = loadedDocument.Pages[0];
TextLineCollection lineCollection;
page.ExtractText(out lineCollection);

foreach (TextLine line in lineCollection.TextLine)
{
    foreach (TextWord word in line.WordCollection)
    {
        foreach (TextGlyph glyph in word.Glyphs)
        {
            RectangleF glyphBox = glyph.GlyphBox;
            Console.WriteLine($"{glyph.Text}: X={glyphBox.X}, Y={glyphBox.Y}, Width={glyphBox.Width}, Height={glyphBox.Height}");
        }
    }
}
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
PdfPageBase page = loadedDocument.Pages[0];
TextLines lineCollection;
page.ExtractText(out lineCollection);

foreach (TextLine line in lineCollection)
{
    foreach (TextWord word in line.WordCollection)
    {
        foreach (TextGlyph glyph in word.Glyphs)
        {
            RectangleF glyphBox = glyph.GlyphBox;
            Console.WriteLine($"{glyph.Text}: X={glyphBox.X}, Y={glyphBox.Y}, Width={glyphBox.Width}, Height={glyphBox.Height}");
        }
    }
}
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing

Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
Dim page As PdfPageBase = loadedDocument.Pages(0)
Dim lineCollection As New TextLines()
page.ExtractText(lineCollection)

For Each line As TextLine In lineCollection
    For Each word As TextWord In line.WordCollection
        For Each glyph As TextGlyph In word.Glyphs
            Dim glyphBox As RectangleF = glyph.GlyphBox
            Console.WriteLine("{0}: X={1}, Y={2}, Width={3}, Height={4}",
                              glyph.Text, glyphBox.X, glyphBox.Y, glyphBox.Width, glyphBox.Height)
        Next
    Next
Next
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

N> If usable font metrics are unavailable, or the text uses a vertical writing mode, `GlyphBox` falls back to the glyph's existing `Bounds`. For rotated or sheared text, the result is an axis-aligned rectangle. Ligatures and Unicode mappings can affect the number of glyph entries; do not assume that it equals the extracted string length.

## Find Text

The [FindText](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_String_System_Collections_Generic_Dictionary_System_Int32_System_Collections_Generic_List_System_Drawing_RectangleF____) method on the [PdfLoadedDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html) class locates text within a PDF document. The method returns both the page number and the rectangular coordinates of the identified text occurrences, which is useful for highlighting, redaction, or building search features.

The following code example demonstrates the use of the `FindText` method.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" playgroundButtonLink="https://raw.githubusercontent.com/SyncfusionExamples/PDF-Examples/master/Text/Find-text-in-PDF-document/.NET/Find-text-in-PDF-document/Program.cs" %}

using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Returns the page number and the rectangle positions of the text matches.
Dictionary<int, List<RectangleF>> matchRects = new Dictionary<int, List<RectangleF>>();
loadedDocument.FindText("document", out matchRects);
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;
using System.Drawing;

//Load an existing PDF document.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
//Returns the page number and the rectangle positions of the text matches.
Dictionary<int, List<RectangleF>> matchRects = new Dictionary<int, List<RectangleF>>();
loadedDocument.FindText("document", out matchRects);
//Close the document.
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing
Imports System.Drawing

'Load an existing PDF document.
Dim loadedDocument As PdfLoadedDocument = New PdfLoadedDocument("Input.pdf")
'Returns the page number and the rectangle positions of the text matches.
Dim matchRects As Dictionary(Of Integer, List(Of RectangleF)) = New Dictionary(Of Integer, List(Of RectangleF))()
loadedDocument.FindText("document", matchRects)
'Close the document.
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/PDF-Examples/tree/master/Text/Find-text-in-PDF-document).

**FindText Module API Reference**

<table>
  <thead>
    <tr>
      <th>Method</th>
      <th>Return Type</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_System_String__Syncfusion_Pdf_Parsing_TextSearchResultCollection__">
          FindText(List&lt;string&gt; searchItems, out TextSearchResultCollection searchResult)
        </a>
      </td>
      <td>bool</td>
      <td>Searches for a list of text strings (<code>searchItems</code>) across the entire document, storing the results in <code>searchResult</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_System_String__Syncfusion_Pdf_Parsing_TextSearchResultCollection__System_Boolean_">
          FindText(List&lt;string&gt; searchItems, out TextSearchResultCollection searchResult, bool enableMultiThreading)
        </a>
      </td>
      <td>bool</td>
      <td>Searches for a list of text strings with multi-threading enabled, storing the results in <code>searchResult</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_System_String__System_Int32_System_Collections_Generic_List_Syncfusion_Pdf_Parsing_MatchedItem___">
          FindText(List&lt;string&gt; searchItems, int pageIndex, out List&lt;MatchedItem&gt; searchResults)
        </a>
      </td>
      <td>bool</td>
      <td>Searches for text strings on a specific page (<code>pageIndex</code>), returning matches in <code>searchResults</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_System_String__System_Int32_TextSearchOptions_System_Collections_Generic_List_Syncfusion_Pdf_Parsing_MatchedItem___">
          FindText(List&lt;string&gt; searchItems, int pageIndex, TextSearchOptions textSearchOption, out List&lt;MatchedItem&gt; searchResults)
        </a>
      </td>
      <td>bool</td>
      <td>Searches on a specific page with search options, returning matches in <code>searchResults</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_System_String__TextSearchOptions_Syncfusion_Pdf_Parsing_TextSearchResultCollection__">
          FindText(List&lt;string&gt; searchItems, TextSearchOptions textSearchOption, out TextSearchResultCollection searchResult)
        </a>
      </td>
      <td>bool</td>
      <td>Searches with custom options, storing results in <code>searchResult</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_System_String__TextSearchOptions_Syncfusion_Pdf_Parsing_TextSearchResultCollection__System_Boolean_">
          FindText(List&lt;string&gt; searchItems, TextSearchOptions textSearchOption, out TextSearchResultCollection searchResult, bool enableMultiThreading)
        </a>
      </td>
      <td>bool</td>
      <td>Performs a multi-threaded search with options, saving results in <code>searchResult</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_TextSearchItem__Syncfusion_Pdf_Parsing_TextSearchResultCollection__">
          FindText(List&lt;TextSearchItem&gt; searchItems, out TextSearchResultCollection searchResult)
        </a>
      </td>
      <td>bool</td>
      <td>Searches using <code>TextSearchItem</code> objects, storing results in <code>searchResult</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_TextSearchItem__Syncfusion_Pdf_Parsing_TextSearchResultCollection__System_Boolean_">
          FindText(List&lt;TextSearchItem&gt; searchItems, out TextSearchResultCollection searchResult, bool enableMultiThreading)
        </a>
      </td>
      <td>bool</td>
      <td>Performs a multi-threaded search using <code>TextSearchItem</code> objects, storing results in <code>searchResult</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_Collections_Generic_List_TextSearchItem__System_Int32_System_Collections_Generic_List_Syncfusion_Pdf_Parsing_MatchedItem___">
          FindText(List&lt;TextSearchItem&gt; searchItems, int pageIndex, out List&lt;MatchedItem&gt; searchResults)
        </a>
      </td>
      <td>bool</td>
      <td>Searches using <code>TextSearchItem</code> on a specific page, returning <code>MatchedItem</code> results.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_String_System_Collections_Generic_Dictionary_System_Int32_System_Collections_Generic_List_System_Drawing_RectangleF____">
          FindText(string text, out Dictionary&lt;int, List&lt;RectangleF&gt;&gt; matchRect)
        </a>
      </td>
      <td>bool</td>
      <td>Finds a text string and returns match rectangles for all pages in <code>matchRect</code>.</td>
    </tr>
    <tr>
      <td>
        <a href="https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument_FindText_System_String_System_Int32_System_Collections_Generic_List_System_Drawing_RectangleF___">
          FindText(string text, int index, out List&lt;RectangleF&gt; matchRect)
        </a>
      </td>
      <td>bool</td>
      <td>Finds a text string on a specific page (<code>index</code>), returning rectangles in <code>matchRect</code>.</td>
    </tr>
  </tbody>
</table>

### Retrieving character glyph bounding boxes with FindText

Use a `FindText` overload that returns `MatchedItem` results to retrieve the glyphs associated with each match. The `TextGlyphs` property contains these glyphs in reading order. Read each glyph's `GlyphBox` for its font-metric rectangle, or `Bounds` for its existing character bounds. `MatchedItem.Bounds` continues to return the rectangle for the whole match.

The following example searches the first page for "document" and retrieves the glyph boxes of each match. Page indexes are zero-based. Check the return value before accessing the results because the output collection is `null` when no match is found.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.Collections.Generic;
using Syncfusion.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
List<string> searchItems = new List<string> { "document" };
List<MatchedItem> matches;

if (loadedDocument.FindText(searchItems, 0, out matches))
{
    foreach (MatchedItem match in matches)
    {
        foreach (TextGlyph glyph in match.TextGlyphs)
        {
            RectangleF glyphBox = glyph.GlyphBox;
            Console.WriteLine($"{glyph.Text}: X={glyphBox.X}, Y={glyphBox.Y}, Width={glyphBox.Width}, Height={glyphBox.Height}");
        }
    }
}
loadedDocument.Close(true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.Collections.Generic;
using System.Drawing;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");
List<string> searchItems = new List<string> { "document" };
List<MatchedItem> matches;

if (loadedDocument.FindText(searchItems, 0, out matches))
{
    foreach (MatchedItem match in matches)
    {
        foreach (TextGlyph glyph in match.TextGlyphs)
        {
            RectangleF glyphBox = glyph.GlyphBox;
            Console.WriteLine($"{glyph.Text}: X={glyphBox.X}, Y={glyphBox.Y}, Width={glyphBox.Width}, Height={glyphBox.Height}");
        }
    }
}
loadedDocument.Close(true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.Collections.Generic
Imports System.Drawing
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing

Dim loadedDocument As New PdfLoadedDocument("Input.pdf")
Dim searchItems As New List(Of String) From {"document"}
Dim matches As List(Of MatchedItem) = Nothing

If loadedDocument.FindText(searchItems, 0, matches) Then
    For Each match As MatchedItem In matches
        For Each glyph As TextGlyph In match.TextGlyphs
            Dim glyphBox As RectangleF = glyph.GlyphBox
            Console.WriteLine("{0}: X={1}, Y={2}, Width={3}, Height={4}",
                              glyph.Text, glyphBox.X, glyphBox.Y, glyphBox.Width, glyphBox.Height)
        Next
    Next
End If
loadedDocument.Close(True)

{% endhighlight %}

{% endtabs %}

For document-wide searches that return a `TextSearchResultCollection`, access `TextGlyphs` on each `MatchedItem` in the page results. The same glyph-box coordinate and fallback rules described for `ExtractText` apply to search results.

N> Treat `MatchedItem.TextGlyphs` as read-only. It is empty when no glyph data is available. The `FindText` overloads that return only `RectangleF` collections do not expose individual glyphs; use an overload that returns `MatchedItem` results instead.

## Troubleshooting and FAQ’s

### What is the recommended way to extract form field values from a PDF document?

The [ExtractText](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.PdfPageBase.html#Syncfusion_Pdf_PdfPageBase_ExtractText) API retrieves only the text that is visibly rendered on the page's graphics layer. It does not extract the values contained in interactive form fields such as text boxes, combo boxes, or buttons. This is because form field data resides in the PDF's interactive form (AcroForm) structure, which is separate from the page's content stream.

To retrieve form field values, you have two recommended options:

1. [Flatten form fields](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/working-with-forms#flattening-form-fields-in-a-pdf): Convert interactive form fields into static page content, embedding their values directly into the PDF's text stream. After flattening, any text extraction process (such as `ExtractText`) includes these values.

2. [Iterate through form fields directly](https://help.syncfusion.com/document-processing/pdf/pdf-library/net/working-with-forms#enumerate-the-form-fields): Access each form field in the PDF's form collection and read its value programmatically. This approach provides the most accurate and structured method for extracting form data.
