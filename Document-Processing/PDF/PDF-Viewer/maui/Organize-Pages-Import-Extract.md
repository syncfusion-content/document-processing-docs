---
layout: post
title: Import and Extract Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to import pages from another PDF into a document and extract selected pages into a new PDF using the Organize Pages view in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Import and Extract Pages in .NET MAUI PDF Viewer

Import pages from another PDF into the document you are organizing, or extract selected pages into a new PDF. Both operations are available from the Organize Pages toolbar and in code, so you can combine pages from several files before you save the result.

N> Organize Pages is available on Android, iOS, macOS (Mac Catalyst), and Windows. Import and extract work the same way on every platform.

## Import pages

Open the Organize Pages view and choose **Import** in the toolbar. Select the PDF file that contains the pages you want. The pages from that file are added to the document and appear as thumbnails in the Organize Pages view. Organize the imported pages as needed, then save the document.

To import pages in code, call [InsertPagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The `insertIndex` parameter is the zero-based position where the imported pages are inserted. You keep ownership of the stream, so dispose it when you are done.

{% tabs %}
{% highlight C# hl_lines="1 3" %}
using FileStream stream = File.OpenRead("Document.pdf");
// Insert the pages of Document.pdf at index 3.
await PdfViewer.PageOrganizer.InsertPagesAsync(insertIndex: 3, pdfStream: stream);
{% endhighlight %}
{% endtabs %}

If the source PDF is password-protected, pass the password as the third argument.

{% tabs %}
{% highlight C# hl_lines="2" %}
using FileStream stream = File.OpenRead("Protected.pdf");
await PdfViewer.PageOrganizer.InsertPagesAsync(3, stream, "password");
{% endhighlight %}
{% endtabs %}

N> If the source PDF cannot be opened, the import fails with the message "Unable to open the source PDF for import. The file may be corrupt or require a password."

N> Importing is turned off when [CanImport](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`.

## Extract pages

Extracting creates a new PDF that contains only the selected pages. The document you are organizing is not changed. Select the pages in the Organize Pages view, then choose **Extract** in the toolbar.

To extract pages in code, call [ExtractPagesAsStreamAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The method returns a readable, seekable stream that starts at the beginning. The pages are written in the order of the indexes you pass. You own the returned stream, so dispose it after use.

{% tabs %}
{% highlight C# hl_lines="2 3" %}
// Extract pages 2, 3, and 4 into a new PDF and save it to the app data folder.
int[] pagesToExtract = { 2, 3, 4 };
await using Stream extracted = await PdfViewer.PageOrganizer.ExtractPagesAsStreamAsync(pagesToExtract);
using FileStream file = File.Create(Path.Combine(FileSystem.AppDataDirectory, "Extracted.pdf"));
await extracted.CopyToAsync(file);
{% endhighlight %}
{% endtabs %}

N> Extracting requires a loaded document. Extracting is turned off when [CanExtractPages](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Edit pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-edit)
- [Save pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-save)
- [Open a Document](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/open-a-document)
