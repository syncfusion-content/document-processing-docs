---
title: Get Started with .NET DocLang Converter | Syncfusion
description: Get started with the Syncfusion® .NET DocLang Converter to convert PowerPoint and Word documents to DocLang packages and DocLang XML.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Get Started with .NET DocLang Converter

The Syncfusion<sup>®</sup> .NET DocLang Converter converts PowerPoint and Word documents to DocLang in a console application.

This section explains how to create a console application, install the required NuGet package, convert a PowerPoint presentation, and save the result. It also explains the conversion settings, the output formats, and the exceptions that the converter throws.

## Prerequisites

- Visual Studio 2022 (17.0 or later).
- .NET 8.0 SDK or later.
- A PowerPoint (`.pptx`) or Word (`.docx`) document.

## Create a Console Application (.NET Core)

The following steps illustrate how to create a console application (.NET Core) and convert a PowerPoint presentation to a DocLang package.

{% tabcontents %}

{% tabcontent Visual Studio %}

Step 1: Create a new **Console Application** project.

Step 2: Install the [Syncfusion.DocLangConverter.Net.Core](https://www.nuget.org/packages/Syncfusion.DocLangConverter.Net.Core) NuGet package with the latest stable version as a reference to your console application from <a href="https://www.nuget.org" aria-label="NuGet">NuGet.org</a>.

N> Starting with v34.x.x, if you reference Syncfusion<sup>&reg;</sup> assemblies from a trial setup or from the NuGet feed, you also have to add the "Syncfusion.Licensing" assembly reference and include a license key in your projects. Refer to this [link](https://help.syncfusion.com/common/essential-studio/licensing/overview) to learn about registering the Syncfusion<sup>&reg;</sup> license key in your application.

Step 3: Include the following namespace in the `Program.cs` file.

{% capture codesnippet1 %}
{% tabs %}
{% highlight c# tabtitle="C#" %}
using Syncfusion.DocLangConverter;
{% endhighlight %}
{% endtabs %}
{% endcapture %}
{{ codesnippet1 | OrderList_Indent_Level_1 }}

Step 4: Add the following code to the `Program.cs` file.

The following code snippet registers the license, converts `Input.pptx` to a `DocLangDocument`, and saves it as a DocLang package.

{% capture codesnippet2 %}
{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

// Register the Syncfusion license before the first Syncfusion call.
Syncfusion.Licensing.SyncfusionLicenseProvider.RegisterLicense("YOUR LICENSE KEY");

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");
document.Save("Output.dclx");

{% endhighlight %}
{% endtabs %}
{% endcapture %}
{{ codesnippet2 | OrderList_Indent_Level_1 }}

Step 5: Run the application.

The application converts the presentation and writes `Output.dclx` to the output folder. Open the file in the [DocLang viewer](https://doclang.ai/viewer/) to inspect the result.

{% endtabcontent %}

{% endtabcontents %}

## Create a Console Application (.NET Framework)

The following steps illustrate how to create a console application (.NET Framework) and convert a PowerPoint presentation to a DocLang package.

{% tabcontents %}

{% tabcontent Visual Studio %}

Step 1: Create a new **Console Application (.NET Framework)** project.

Step 2: Install the [Syncfusion.DocLangConverter.Base](https://www.nuget.org/packages/Syncfusion.DocLangConverter.Base) NuGet package with the latest stable version as a reference to your console application from <a href="https://www.nuget.org" aria-label="NuGet">NuGet.org</a>.

Step 3: Include the following namespace in the `Program.cs` file.

{% capture codesnippet3 %}
{% tabs %}
{% highlight c# tabtitle="C#" %}
using Syncfusion.DocLangConverter;
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET" %}
Imports Syncfusion.DocLangConverter
{% endhighlight %}
{% endtabs %}
{% endcapture %}
{{ codesnippet3 | OrderList_Indent_Level_1 }}

Step 4: Add the following code to the `Program.cs` file.

{% capture codesnippet4 %}
{% tabs %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

// Register the Syncfusion license before the first Syncfusion call.
Syncfusion.Licensing.SyncfusionLicenseProvider.RegisterLicense("YOUR LICENSE KEY");

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");
document.Save("Output.dclx");

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

' Register the Syncfusion license before the first Syncfusion call.
Syncfusion.Licensing.SyncfusionLicenseProvider.RegisterLicense("YOUR LICENSE KEY")

Dim converter As New DocLangConverter()
Dim document As DocLangDocument = converter.Convert("Data/Input.pptx")
document.Save("Output.dclx")

{% endhighlight %}
{% endtabs %}
{% endcapture %}
{{ codesnippet4 | OrderList_Indent_Level_1 }}

Step 5: Run the application.

The application converts the presentation and writes `Output.dclx` to the output folder.

{% endtabcontent %}

{% endtabcontents %}

N> Refer to the appropriate tabs in the code snippets section: ***C# [Cross-platform]*** for ASP.NET Core, Blazor, .NET MAUI, and WinUI; ***C# [Windows-specific]*** for Windows Forms and WPF; ***VB.NET [Windows-specific]*** for VB.NET applications. The converter API is the same on all platforms.

## Save a DocLang Document

The `DocLangDocument` class has no public members for reading or editing its content. You get it from the `Convert` method and save it. The `Save` method has three overloads.

<table>
<tr>
<th>Overload</th>
<th>Behavior</th>
</tr>
<tr>
<td><code>Save(string fileName)</code></td>
<td>Selects the format from the file extension, <code>.dclx</code> or <code>.dclg</code>. The comparison ignores case.</td>
</tr>
<tr>
<td><code>Save(string fileName, DocLangFormatType type)</code></td>
<td>Writes the given format. The method does not check the file extension.</td>
</tr>
<tr>
<td><code>Save(Stream stream, DocLangFormatType type)</code></td>
<td>Writes at the current position of the stream. The method leaves the stream open and does not rewind it.</td>
</tr>
</table>

The `DocLangFormatType` enumeration has two values: `Dclx` for the package and `Dclg` for the XML.

The following code snippet saves a document by file extension and by explicit format.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");

// The format comes from the extension.
document.Save("Output.dclx");
document.Save("Output.dclg");

// The format is given explicitly. The extension is not checked.
document.Save("Output.xml", DocLangFormatType.Dclg);

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");

// The format comes from the extension.
document.Save("Output.dclx");
document.Save("Output.dclg");

// The format is given explicitly. The extension is not checked.
document.Save("Output.xml", DocLangFormatType.Dclg);

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
Dim document As DocLangDocument = converter.Convert("Data/Input.pptx")

' The format comes from the extension.
document.Save("Output.dclx")
document.Save("Output.dclg")

' The format is given explicitly. The extension is not checked.
document.Save("Output.xml", DocLangFormatType.Dclg)

{% endhighlight %}
{% endtabs %}

Before the converter writes anything, `Save` checks the document against the DocLang rules. If the check fails, `Save` throws a `DocLangConversionException` and writes nothing. If writing a file fails, the converter deletes the partial file.

### Save to a stream

The following code snippet saves the same document to two memory streams, one for each format. `Save` leaves the stream at its end, so set `Position` to `0` before you read the stream back.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");

using (MemoryStream package = new MemoryStream())
using (MemoryStream xml = new MemoryStream())
{
    document.Save(package, DocLangFormatType.Dclx);
    document.Save(xml, DocLangFormatType.Dclg);

    // Save leaves the stream at its end. Rewind it before you read it.
    xml.Position = 0;
    using (StreamReader reader = new StreamReader(xml))
    {
        string doclangXml = reader.ReadToEnd();
    }
}

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
DocLangDocument document = converter.Convert("Data/Input.pptx");

using (MemoryStream package = new MemoryStream())
using (MemoryStream xml = new MemoryStream())
{
    document.Save(package, DocLangFormatType.Dclx);
    document.Save(xml, DocLangFormatType.Dclg);

    // Save leaves the stream at its end. Rewind it before you read it.
    xml.Position = 0;
    using (StreamReader reader = new StreamReader(xml))
    {
        string doclangXml = reader.ReadToEnd();
    }
}

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.IO
Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
Dim document As DocLangDocument = converter.Convert("Data/Input.pptx")

Using package As New MemoryStream()
    Using xml As New MemoryStream()
        document.Save(package, DocLangFormatType.Dclx)
        document.Save(xml, DocLangFormatType.Dclg)

        ' Save leaves the stream at its end. Rewind it before you read it.
        xml.Position = 0
        Using reader As New StreamReader(xml)
            Dim doclangXml As String = reader.ReadToEnd()
        End Using
    End Using
End Using

{% endhighlight %}
{% endtabs %}

## Configure the Conversion Settings

The `DocLangConverter.Settings` property holds the conversion settings. Change its properties before you call `Convert`. You can also create a `DocLangConverterSettings` object and pass it to the `DocLangConverter` constructor. The constructor throws an `ArgumentNullException` when the settings are `null`.

The following table lists each setting, its default value, and the effect of changing it.

<table>
<tr>
<th>Setting</th>
<th>Default</th>
<th>Effect when changed from the default</th>
</tr>
<tr>
<td><code>IncludePageImages</code></td>
<td><code>true</code></td>
<td>When <code>false</code>, the converter does not render page images during <code>Convert</code>, and the <code>.dclx</code> package has no <code>pages</code> folder. Conversion is faster. Use it when you save only <code>.dclg</code> files. The setting affects <code>.dclx</code> output only.</td>
</tr>
<tr>
<td><code>IncludeLocations</code></td>
<td><code>true</code></td>
<td>When <code>false</code>, no element has a <code>&lt;location&gt;</code>.</td>
</tr>
<tr>
<td><code>IncludeMetadata</code></td>
<td><code>false</code></td>
<td>When <code>true</code>, the document head gets <code>generated_by</code>, one <code>page_size</code> for each page, and a <code>title</code>. For Word, the title is the document title property, or the first heading when that property is empty. For PowerPoint, the title is the first heading.</td>
</tr>
<tr>
<td><code>Presentation.IncludeSpeakerNotes</code></td>
<td><code>true</code></td>
<td>When <code>false</code>, the converter does not write speaker notes.</td>
</tr>
<tr>
<td><code>Presentation.IncludeHeaderFooter</code></td>
<td><code>true</code></td>
<td>When <code>false</code>, the converter does not write the footer, date, and slide number placeholders.</td>
</tr>
<tr>
<td><code>Word.IncludeHeaderFooter</code></td>
<td><code>true</code></td>
<td>When <code>false</code>, the converter does not write page headers and footers.</td>
</tr>
</table>

Two behaviors are fixed and have no setting. Element locations use a 1000 x 1000 grid for each page, and pictures are always embedded as `data:` URIs.

The following code snippet changes the settings on the converter.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
converter.Settings.IncludePageImages = false;
converter.Settings.IncludeLocations = true;
converter.Settings.IncludeMetadata = true;
converter.Settings.Presentation.IncludeSpeakerNotes = false;
converter.Settings.Presentation.IncludeHeaderFooter = false;
converter.Settings.Word.IncludeHeaderFooter = false;

converter.Convert("Data/Input.pptx").Save("Output.dclg");

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
converter.Settings.IncludePageImages = false;
converter.Settings.IncludeLocations = true;
converter.Settings.IncludeMetadata = true;
converter.Settings.Presentation.IncludeSpeakerNotes = false;
converter.Settings.Presentation.IncludeHeaderFooter = false;
converter.Settings.Word.IncludeHeaderFooter = false;

converter.Convert("Data/Input.pptx").Save("Output.dclg");

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
converter.Settings.IncludePageImages = False
converter.Settings.IncludeLocations = True
converter.Settings.IncludeMetadata = True
converter.Settings.Presentation.IncludeSpeakerNotes = False
converter.Settings.Presentation.IncludeHeaderFooter = False
converter.Settings.Word.IncludeHeaderFooter = False

converter.Convert("Data/Input.pptx").Save("Output.dclg")

{% endhighlight %}
{% endtabs %}

The following code snippet passes the settings to the constructor.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

DocLangConverterSettings settings = new DocLangConverterSettings();
settings.IncludeMetadata = true;
settings.Word.IncludeHeaderFooter = false;

DocLangConverter converter = new DocLangConverter(settings);
converter.Convert("Data/Input.docx").Save("Output.dclx");

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.DocLangConverter;

DocLangConverterSettings settings = new DocLangConverterSettings();
settings.IncludeMetadata = true;
settings.Word.IncludeHeaderFooter = false;

DocLangConverter converter = new DocLangConverter(settings);
converter.Convert("Data/Input.docx").Save("Output.dclx");

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.DocLangConverter

Dim settings As New DocLangConverterSettings()
settings.IncludeMetadata = True
settings.Word.IncludeHeaderFooter = False

Dim converter As New DocLangConverter(settings)
converter.Convert("Data/Input.docx").Save("Output.dclx")

{% endhighlight %}
{% endtabs %}

## Handle Conversion Errors

The converter does not throw an exception for content that it cannot map, such as an unsupported shape. It leaves that content out and continues the conversion. Refer to the [PowerPoint](https://help.syncfusion.com/document-processing/doclang-converter/net/powerpoint-to-doclang-conversion#supported-and-unsupported-content) and [Word](https://help.syncfusion.com/document-processing/doclang-converter/net/word-to-doclang-conversion#supported-and-unsupported-content) pages for the content that each conversion handles.

The following table lists the exceptions that the converter can throw.

<table>
<tr>
<th>Call</th>
<th>Situation</th>
<th>Exception</th>
</tr>
<tr>
<td>Any <code>Convert</code> overload</td>
<td>An argument is <code>null</code>.</td>
<td><code>ArgumentNullException</code></td>
</tr>
<tr>
<td><code>Convert(string)</code></td>
<td>The file extension is not supported. The converter checks the extension before it checks the file.</td>
<td><code>NotSupportedException</code></td>
</tr>
<tr>
<td><code>Convert(string)</code></td>
<td>The file does not exist.</td>
<td><code>FileNotFoundException</code></td>
</tr>
<tr>
<td><code>Convert(Stream, SourceFormat)</code></td>
<td>The format is <code>SourceFormat.Pdf</code> or <code>SourceFormat.Excel</code>.</td>
<td><code>NotSupportedException</code></td>
</tr>
<tr>
<td>Any <code>Convert</code> overload</td>
<td>The converter cannot read or convert the source. The <code>InnerException</code> property holds the original error.</td>
<td><code>DocLangConversionException</code></td>
</tr>
<tr>
<td><code>Save(string)</code></td>
<td>The file name is <code>null</code>, empty, or white space.</td>
<td><code>ArgumentNullException</code> for <code>null</code>; <code>ArgumentException</code> for an empty or white-space name</td>
</tr>
<tr>
<td><code>Save(string)</code></td>
<td>The extension is not <code>.dclx</code> or <code>.dclg</code>.</td>
<td><code>NotSupportedException</code></td>
</tr>
<tr>
<td><code>Save(Stream, DocLangFormatType)</code></td>
<td>The stream is <code>null</code> or is not writable.</td>
<td><code>ArgumentNullException</code> for <code>null</code>; <code>ArgumentException</code> for a stream that is not writable</td>
</tr>
<tr>
<td>Any <code>Save</code> overload</td>
<td>The document fails the DocLang check. The exception message lists the issues.</td>
<td><code>DocLangConversionException</code></td>
</tr>
<tr>
<td>Any <code>Save</code> overload</td>
<td>A file system or stream I/O error occurs.</td>
<td>The original I/O exception, unchanged</td>
</tr>
</table>

The following code snippet handles the common exceptions.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using System;
using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
try
{
    converter.Convert("Data/Input.pptx").Save("Output.dclx");
}
catch (NotSupportedException ex)
{
    Console.WriteLine("Unsupported input or output format: " + ex.Message);
}
catch (FileNotFoundException ex)
{
    Console.WriteLine("Input file not found: " + ex.FileName);
}
catch (DocLangConversionException ex)
{
    // InnerException holds the original error from the source library, when there is one.
    Console.WriteLine("Conversion failed: " + ex.Message);
    if (ex.InnerException != null)
    {
        Console.WriteLine("Cause: " + ex.InnerException.Message);
    }
}

{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}

using System;
using System.IO;
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();
try
{
    converter.Convert("Data/Input.pptx").Save("Output.dclx");
}
catch (NotSupportedException ex)
{
    Console.WriteLine("Unsupported input or output format: " + ex.Message);
}
catch (FileNotFoundException ex)
{
    Console.WriteLine("Input file not found: " + ex.FileName);
}
catch (DocLangConversionException ex)
{
    // InnerException holds the original error from the source library, when there is one.
    Console.WriteLine("Conversion failed: " + ex.Message);
    if (ex.InnerException != null)
    {
        Console.WriteLine("Cause: " + ex.InnerException.Message);
    }
}

{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System
Imports System.IO
Imports Syncfusion.DocLangConverter

Dim converter As New DocLangConverter()
Try
    converter.Convert("Data/Input.pptx").Save("Output.dclx")
Catch ex As NotSupportedException
    Console.WriteLine("Unsupported input or output format: " & ex.Message)
Catch ex As FileNotFoundException
    Console.WriteLine("Input file not found: " & ex.FileName)
Catch ex As DocLangConversionException
    ' InnerException holds the original error from the source library, when there is one.
    Console.WriteLine("Conversion failed: " & ex.Message)
    If ex.InnerException IsNot Nothing Then
        Console.WriteLine("Cause: " & ex.InnerException.Message)
    End If
End Try

{% endhighlight %}
{% endtabs %}

## Thread Safety

Do not use one `DocLangConverter` instance from two threads at the same time. Create one instance for each thread or each request. Separate instances are independent. Refer to [Can I convert many files in parallel?](https://help.syncfusion.com/document-processing/doclang-converter/net/faq/can-i-convert-many-files-in-parallel)

## Next Steps

- [Convert PowerPoint to DocLang](https://help.syncfusion.com/document-processing/doclang-converter/net/powerpoint-to-doclang-conversion)
- [Convert Word to DocLang](https://help.syncfusion.com/document-processing/doclang-converter/net/word-to-doclang-conversion)
