---
title: EPUB Conversion in .NET Word | Syncfusion
description: Learn how to convert Word document to EPUB and EPUB to Word document using the .NET Word library without Microsoft Word or interop dependencies
platform: document-processing
control: DocIO
documentation: UG
---

# EPUB Conversion in .NET Word

Convert a Word document to the EPUB v2.0 file format and an EPUB file back to a Word document with a few lines of code by using Essential<sup>&reg;</sup> DocIO.

## Assemblies and NuGet packages required

Refer to the following links for the assemblies and NuGet packages required based on your platform to convert a Word document to an EPUB file and an EPUB file to a Word document using the [.NET Word Library](https://www.syncfusion.com/document-sdk/net-word-library) (DocIO).

* [Word to EPUB conversion assemblies](https://help.syncfusion.com/document-processing/word/word-library/net/assemblies-required)
* [Word to EPUB conversion NuGet packages](https://help.syncfusion.com/document-processing/word/word-library/net/nuget-packages-required)

The following elements are supported in EPUB conversion.

* Text and Paragraph Formatting
* Lists
* Tables
* Images
* Footnote
* Hyperlink
* Styles
* Table of Contents
* Document Properties

## Convert Word Document to EPUB

The following code illustrates how to convert the Word document to an EPUB file.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
FileStream fileStreamPath = new FileStream("Template.docx", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
//Loads an existing Word document through constructor of WordDocument class
using (WordDocument document = new WordDocument(fileStreamPath, FormatType.Docx))
{
    //Saves the Word document as EPUB to MemoryStream
    MemoryStream stream = new MemoryStream();
    document.Save(stream, FormatType.EPub);
    //Closes the Word document
    document.Close();
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Loads an existing document
WordDocument document = new WordDocument("Template.docx", FormatType.Docx);
//Exports the fonts used in the document
document.SaveOptions.EPubExportFont = true;
//Exports header and footer
document.SaveOptions.HtmlExportHeadersFooters = true;
//Saves the document as EPub file
document.Save("WordToEPub.epub", FormatType.EPub);
//Closes the document
document.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Loads an existing document
Dim document As New WordDocument("Template.docx", FormatType.Docx)
'Exports the fonts used in the document
document.SaveOptions.EPubExportFont = True
'Exports header and footer
document.SaveOptions.HtmlExportHeadersFooters = True
'Saves the document as EPub file
document.Save("WordToEPub.epub", FormatType.EPub)
'Closes the document
document.Close()
{% endhighlight %}

{% highlight c# tabtitle="UWP" %}
//Loads the template document 
Assembly assembly = typeof(App).GetTypeInfo().Assembly;
WordDocument document = new WordDocument(assembly.GetManifestResourceStream("Sample.Assets.Template.docx"), FormatType.Docx);
//Exports the fonts used in the document
document.SaveOptions.EPubExportFont = true;
//Exports header and footer
document.SaveOptions.HtmlExportHeadersFooters = true;
//Saves the document as EPub file
MemoryStream stream = new MemoryStream();
await document.SaveAsync(stream, FormatType.EPub);
//Saves the stream as Word file in local machine
Save(stream, "WordToEPub.epub");
//Closes the document
document.Close();

//Saves the EPUB file using a file picker
async void Save(MemoryStream streams, string filename)
{
    streams.Position = 0;
    StorageFile stFile;
    if (!(Windows.Foundation.Metadata.ApiInformation.IsTypePresent("Windows.Phone.UI.Input.HardwareButtons")))
    {
        FileSavePicker savePicker = new FileSavePicker();
        savePicker.DefaultFileExtension = ".epub";
        savePicker.SuggestedFileName = filename;
        savePicker.FileTypeChoices.Add("Word Documents", new List<string>() { ".epub" });
        stFile = await savePicker.PickSaveFileAsync();
    }
    else
    {
        StorageFolder local = Windows.Storage.ApplicationData.Current.LocalFolder;
        stFile = await local.CreateFileAsync(filename, CreationCollisionOption.ReplaceExisting);
    }
    if (stFile != null)
    {
        using (IRandomAccessStream zipStream = await stFile.OpenAsync(FileAccessMode.ReadWrite))
        {
            //Writes compressed data from memory to the file
            using (Stream outstream = zipStream.AsStreamForWrite())
            {
                byte[] buffer = outputStream.ToArray();
                outstream.Write(buffer, 0, buffer.Length);
                outstream.Flush();
            }
        }
    }
    //Launches the saved EPUB file in the default reader
    await Windows.System.Launcher.LaunchFileAsync(stFile);
}
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from [GitHub](https://github.com/SyncfusionExamples/DocIO-Examples/tree/main/Word-to-EPUB-conversion/Convert-Word-to-EPUB).

## Convert EPUB to Word Document

The following code example shows how to convert an EPUB file into a Word document.

N> Refer to the appropriate tabs in the code snippets section: ***C# [Cross-platform]*** for ASP.NET Core, Blazor, Xamarin, UWP, .NET MAUI, and WinUI; ***C# [Windows-specific]*** for WinForms and WPF; ***VB.NET [Windows-specific]*** for VB.NET applications.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}
FileStream fileStreamPath = new FileStream("Input.epub", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
//Opens an existing EPUB document from file system through constructor of WordDocument class
using (WordDocument document = new WordDocument(fileStreamPath, FormatType.EPub))
{
    //Saves the Word document to MemoryStream
    MemoryStream stream = new MemoryStream();
    document.Save(stream, FormatType.Docx);
    //Closes the Word document
    document.Close();
}
{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}
//Loads an existing EPUB document
WordDocument document = new WordDocument("Input.epub", FormatType.EPub);
//Saves the document as DOCX file
document.Save("EPubToWord.docx", FormatType.Docx);
//Closes the document
document.Close();
{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
'Loads an existing EPUB document
Dim document As New WordDocument("Input.epub", FormatType.EPub)
'Saves the document as DOCX file
document.Save("EPubToWord.docx", FormatType.Docx)
'Closes the document
document.Close()
{% endhighlight %}

{% endtabs %}

You can download a complete working sample from GitHub.

N> EPUB to Word conversion is supported only in Windows Forms, UWP, WPF, ASP.NET Web, and MVC platforms.

## Supported Document elements
<table>
<thead> 
<tr>
<th>Document Element</th>
<th>Attribute</th>
<th>Support Status</th>
<th>Notes</th>
</tr>
</thead>
<tr>
<td>
Paragraph<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Table<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Inline Content control<br/><br/></td>
<td>
<br/><br/></td>
<td>
Partial<br/><br/></td>
<td>
Not supported. Contents inside it are preserved.<br/><br/></td>
</tr>
<tr>
<td>
BlockContent control<br/><br/></td>
<td>
<br/><br/></td>
<td>
Partial<br/><br/></td>
<td>
Not supported. Contents inside it are preserved.<br/><br/></td>
</tr>
<tr>
<td>
AlternateChunk<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Header Footer<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
Not supported in EPUB output.<br/><br/></td>
</tr>
<tr>
<td>
Textrange<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Picture<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Field<br/><br/></td>
<td>
<br/><br/></td>
<td>
Partial<br/><br/></td>
<td>
Cross reference fields are preserved as hyperlink bookmarks in EPUB output. Other fields are not preserved. DocIO preserves the field result.<br/><br/></td>
</tr>
<tr>
<td>
CheckBox<br/><br/></td>
<td>
<br/><br/></td>
<td>
Partial<br/><br/></td>
<td>
Preserved as symbol.<br/><br/></td>
</tr>
<tr>
<td>
Bookmark<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Shape<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Comment<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Footnote/Endnote<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
TextBox<br/><br/></td>
<td>
<br/><br/></td>
<td>
Partial<br/><br/></td>
<td>
Not supported in EPUB output. DocIO preserves it as a table.<br/><br/></td>
</tr>
<tr>
<td>
Break<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Symbol<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
TOC<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Chart<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
SmartArt<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Canvas<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
OleObject<br/><br/></td>
<td>
<br/><br/></td>
<td>
Partial<br/><br/></td>
<td>
Not supported in EPUB output. The icon image is not loaded properly.<br/><br/></td>
</tr>
<tr>
<td>
EditableRange<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Math<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Ink<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
Preserved as image in EPUB output.<br/><br/></td>
</tr>
<tr>
<td>
Watermark<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Hyperlink<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Revisions<br/><br/></td>
<td>
<br/><br/></td>
<td>
No<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Styles<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
Formatting<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
<tr>
<td>
List<br/><br/></td>
<td>
<br/><br/></td>
<td>
Yes<br/><br/></td>
<td>
-<br/><br/></td>
</tr>
</table>

## Frequently Asked Questions

* [How to set title when converting Word document to EPUB?](https://help.syncfusion.com/document-processing/word/word-library/net/faqs/html-and-epub-conversions-faqs#how-to-set-title-when-converting-word-document-to-epub)

## See also

* [Word to HTML conversion](html-conversions)
* [Word to Markdown conversion](word-to-markdown-conversion)
