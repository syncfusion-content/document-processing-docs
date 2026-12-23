---
title: Open PDF file in C# and VB.NET | Syncfusion
description: Learn how to open PDF files from the file system, stream, or byte array in C# and VB.NET using Syncfusion .NET PDF.
platform: document-processing
control: PDF
documentation: UG
---
# Open PDF file in C# and VB.NET

## Namespaces required

The following namespace of the Essential<sup>&reg;</sup> PDF library must be included in your application to load a PDF document.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.Pdf.Parsing;

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using Syncfusion.Pdf.Parsing;

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports Syncfusion.Pdf.Parsing

{% endhighlight %}

{% endtabs %}

## Opening an existing PDF document

You can open an existing PDF document by using the [PdfLoadedDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html) class. The following example shows how to load an existing document from a physical path on the file system.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Open an existing PDF document from a file path through the `PdfLoadedDocument` constructor.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(@"Input.pdf");

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing document from the file system.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf");

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing document from the file system.
Dim loadedDocument As New PdfLoadedDocument("Input.pdf")

{% endhighlight %}

{% endtabs %}

## Opening an existing PDF document from a stream

You can open an existing document from a stream by using the [PdfLoadedDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html) class as shown below.

{% tabs %} 

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Open an existing PDF document from a stream through the `PdfLoadedDocument` constructor.
FileStream inputPDFStream = new FileStream(@"Input.pdf", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing document from a stream.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing document from a stream.
Dim loadedDocument As New PdfLoadedDocument(inputPDFStream)

{% endhighlight %}

{% endtabs %}

## Opening an existing PDF document from a byte array

You can open an existing document from a byte array by using the [PdfLoadedDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html) class as shown in the following code example.

{% tabs %} 

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Open an existing document from a byte array.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFByteArray);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing document from a byte array.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFByteArray);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing document from a byte array.
Dim loadedDocument As New PdfLoadedDocument(inputPDFByteArray)

{% endhighlight %}

{% endtabs %}

## Opening an encrypted PDF document

You can open an existing encrypted PDF document from the file system, a stream, or a byte array using the [PdfLoadedDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument__ctor_System_Byte___System_String_) class, as shown in the following code examples.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Open an encrypted PDF document from a file path through the `PdfLoadedDocument` constructor.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(@"Input.pdf", "password");

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing encrypted document from the file system.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf", "password");

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing encrypted document from the file system.
Dim loadedDocument As New PdfLoadedDocument("Input.pdf", "password")

{% endhighlight %}

{% endtabs %}

{% tabs %} 

{% highlight c# tabtitle="C# [Cross-platform]" %}	

//Open an encrypted PDF document from a stream through the `PdfLoadedDocument` constructor.
FileStream inputPDFStream = new FileStream(@"Input.pdf", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream, "password");

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing encrypted document from a stream.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream, "password");

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing encrypted document from a stream.
Dim loadedDocument As New PdfLoadedDocument(inputPDFStream, "password")

{% endhighlight %}

{% endtabs %}

{% tabs %} 

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Open an existing encrypted document from a byte array.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFByteArray, "password");

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing encrypted document from a byte array.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFByteArray, "password");

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing encrypted document from a byte array.
Dim loadedDocument As New PdfLoadedDocument(inputPDFByteArray, "password")

{% endhighlight %}

{% endtabs %}

## Opening a corrupted PDF document

You can open a corrupted PDF document from the file system, a stream, or a byte array using the [PdfLoadedDocument](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadedDocument.html#Syncfusion_Pdf_Parsing_PdfLoadedDocument__ctor_System_Byte___System_String_System_Boolean_) class, as shown below. The `OpenAndRepair` constructor enables repair mode so that the library can attempt to recover the document's structure.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Open an existing corrupted PDF document from a file path through the `PdfLoadedDocument` constructor (OpenAndRepair overload).
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(@"Input.pdf", true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing corrupted document from the file system.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument("Input.pdf", true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing corrupted document from the file system.
Dim loadedDocument As New PdfLoadedDocument("Input.pdf", True)

{% endhighlight %}

{% endtabs %}

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}	

//Open an existing corrupted PDF document from a stream through the `PdfLoadedDocument` constructor (OpenAndRepair overload).
FileStream inputPDFStream = new FileStream(@"Input.pdf", FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream, true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing corrupted document from a stream.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream, true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing corrupted document from a stream.
Dim loadedDocument As New PdfLoadedDocument(inputPDFStream, True)

{% endhighlight %}

{% endtabs %}

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

//Open an existing corrupted document from a byte array.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFByteArray, true);

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

//Open an existing corrupted document from a byte array.
PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFByteArray, true);

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

'Open an existing corrupted document from a byte array.
Dim loadedDocument As New PdfLoadedDocument(inputPDFByteArray, True)

{% endhighlight %}

{% endtabs %}

N> 1. The OpenAndRepair overload can resolve basic cross-reference offset issues and cannot repair complex document corruption.
N> 2. Using this overload may cause a performance delay when compared with other overloads, due to the repair process.
N> 3. If the document is encrypted, supply the password as an additional constructor argument: `new PdfLoadedDocument("Input.pdf", "password", true)`.

## Configuring memory limits for decompressed PDF streams

Compressed streams in a PDF document can expand significantly during decompression. When processing untrusted PDF documents, use the `MaxDecompressedStreamSize` property of `PdfLoadOptions` to limit the decompressed size of each individual stream. This helps protect applications against excessive memory consumption caused by decompression bombs.

Set `MaxDecompressedStreamSize` in bytes before passing the options to the `PdfLoadedDocument` constructor. If a stream exceeds the configured limit during document loading or subsequent operations that decompress streams, such as text extraction, a `PdfDecompressionLimitException` is thrown. Keep both document loading and stream-processing operations inside the `try` block to handle this exception.

The following example sets a 20 MB (20 × 1024 × 1024 bytes) limit per stream and disables document repair by setting `OpenAndRepair` to `false`.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Limit the decompressed size of each individual stream to 20 MB.
PdfLoadOptions options = new PdfLoadOptions();
options.MaxDecompressedStreamSize = 20L * 1024L * 1024L;
options.OpenAndRepair = false;

try
{
    using (FileStream inputPDFStream = new FileStream("suspicious.pdf", FileMode.Open, FileAccess.Read))
    using (PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream, options))
    {
        //The limit also applies when streams are decompressed during text extraction.
        string text = loadedDocument.Pages[0].ExtractText();
    }
}
catch (PdfDecompressionLimitException ex)
{
    System.Console.WriteLine("Security limit triggered: " + ex.Message);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Limit the decompressed size of each individual stream to 20 MB.
PdfLoadOptions options = new PdfLoadOptions();
options.MaxDecompressedStreamSize = 20L * 1024L * 1024L;
options.OpenAndRepair = false;

try
{
    using (FileStream inputPDFStream = new FileStream("suspicious.pdf", FileMode.Open, FileAccess.Read))
    using (PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream, options))
    {
        //The limit also applies when streams are decompressed during text extraction.
        string text = loadedDocument.Pages[0].ExtractText();
    }
}
catch (PdfDecompressionLimitException ex)
{
    System.Console.WriteLine("Security limit triggered: " + ex.Message);
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing

'Limit the decompressed size of each individual stream to 20 MB.
Dim options As New PdfLoadOptions()
options.MaxDecompressedStreamSize = 20L * 1024L * 1024L
options.OpenAndRepair = False

Try
    Using inputPDFStream As New FileStream("suspicious.pdf", FileMode.Open, FileAccess.Read)
        Using loadedDocument As New PdfLoadedDocument(inputPDFStream, options)
            'The limit also applies when streams are decompressed during text extraction.
            Dim text As String = loadedDocument.Pages(0).ExtractText()
        End Using
    End Using
Catch ex As PdfDecompressionLimitException
    System.Console.WriteLine("Security limit triggered: " & ex.Message)
End Try

{% endhighlight %}

{% endtabs %}

N> The limit applies to each individual decompressed stream, not to the PDF file size or the total memory used to process the document. Choose a limit that accommodates the expected stream sizes in your PDF documents.

## Configuring a document-wide limit for decompressed PDF streams

The `MaxDecompressedStreamSize` property limits each stream on its own. A document that contains many streams can still expand to a large total size when every stream stays under the per-stream limit. To cap the combined decompressed size of all streams in a document, set the `MaxDocumentDecompressedSize` property of the [PdfLoadOptions](https://help.syncfusion.com/cr/document-processing/Syncfusion.Pdf.Parsing.PdfLoadOptions.html) class to a value in bytes. The library adds up the decompressed size of all streams in the document. When the total exceeds the limit, the library throws a `PdfDecompressionLimitException`.

Use both properties together to protect against different risks. The per-stream limit stops a single stream that exceeds the size limit, and the document-wide limit stops many streams that add up to a large total.

| **Property**                  | **Scope**                                   | **Exception when the limit is exceeded** |
| ----------------------------- | ------------------------------------------- | ---------------------------------------- |
| `MaxDecompressedStreamSize`   | Each individual stream in the document      | `PdfDecompressionLimitException`         |
| `MaxDocumentDecompressedSize` | The total decompressed size of all streams  | `PdfDecompressionLimitException`         |

The following example sets a 20 MB (20 × 1024 × 1024 bytes) total limit for the document and disables document repair by setting `OpenAndRepair` to `false`. It catches `PdfDecompressionLimitException` to report a triggered security limit.

{% tabs %}

{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Limit the total decompressed size of all streams in the document to 20 MB.
PdfLoadOptions options = new PdfLoadOptions();
options.MaxDocumentDecompressedSize = 20L * 1024L * 1024L;
options.OpenAndRepair = false;

try
{
    using (FileStream inputPDFStream = new FileStream("suspicious.pdf", FileMode.Open, FileAccess.Read))
    using (PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream, options))
    {
        //Parsing and stream decoding are bounded by the document-wide limit.
        string text = loadedDocument.Pages[0].ExtractText();
    }
}
catch (PdfDecompressionLimitException ex)
{
    //Thrown when the cumulative decompressed size of all streams exceeds the 20 MB document limit.
    System.Console.WriteLine("Security limit triggered: " + ex.Message);
}

{% endhighlight %}

{% highlight c# tabtitle="C# [Windows-specific]" %}

using System.IO;
using Syncfusion.Pdf;
using Syncfusion.Pdf.Parsing;

//Limit the total decompressed size of all streams in the document to 20 MB.
PdfLoadOptions options = new PdfLoadOptions();
options.MaxDocumentDecompressedSize = 20L * 1024L * 1024L;
options.OpenAndRepair = false;

try
{
    using (FileStream inputPDFStream = new FileStream("suspicious.pdf", FileMode.Open, FileAccess.Read))
    using (PdfLoadedDocument loadedDocument = new PdfLoadedDocument(inputPDFStream, options))
    {
        //Parsing and stream decoding are bounded by the document-wide limit.
        string text = loadedDocument.Pages[0].ExtractText();
    }
}
catch (PdfDecompressionLimitException ex)
{
    //Thrown when the cumulative decompressed size of all streams exceeds the 20 MB document limit.
    System.Console.WriteLine("Security limit triggered: " + ex.Message);
}

{% endhighlight %}

{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}

Imports System.IO
Imports Syncfusion.Pdf
Imports Syncfusion.Pdf.Parsing

'Limit the total decompressed size of all streams in the document to 20 MB.
Dim options As New PdfLoadOptions()
options.MaxDocumentDecompressedSize = 20L * 1024L * 1024L
options.OpenAndRepair = False

Try
    Using inputPDFStream As New FileStream("suspicious.pdf", FileMode.Open, FileAccess.Read)
        Using loadedDocument As New PdfLoadedDocument(inputPDFStream, options)
            'Parsing and stream decoding are bounded by the document-wide limit.
            Dim text As String = loadedDocument.Pages(0).ExtractText()
        End Using
    End Using
Catch ex As PdfDecompressionLimitException
    'Thrown when the cumulative decompressed size of all streams exceeds the 20 MB document limit.
    System.Console.WriteLine("Security limit triggered: " & ex.Message)
End Try

{% endhighlight %}

{% endtabs %}

N> 1. The document-wide limit counts the decompressed data of all streams together. It does not limit the PDF file size or the total memory that the library uses for other work.
N> 2. Catch `PdfDecompressionLimitException` before a general exception handler so that a triggered security limit can be reported separately from other load errors.
N> 3. Discard the document after a `PdfDecompressionLimitException` is thrown. Do not retry the operation with the same document.
