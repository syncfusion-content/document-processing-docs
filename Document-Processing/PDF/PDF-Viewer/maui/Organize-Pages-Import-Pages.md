---
layout: post
title: Import Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to import pages from another PDF into the document you are organizing with the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Import Pages in .NET MAUI PDF Viewer

Import pages from another PDF to combine several files before you save the result. For example, add the signature pages from a second file to the end of a contract. Imported pages appear as thumbnails in the Organize Pages view, so you can reorder, rotate, or remove them like any other page before you save.

## Import pages in the view

1. Open the Organize Pages view.
2. Choose **Import** in the toolbar, and select the PDF file that contains the pages you want.
3. The pages from that file are added to the document and appear as thumbnails.
4. Organize the imported pages as needed, then choose **Save** to apply the changes.

## Import pages in code

To import pages in code, call [InsertPagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The method takes the following arguments:

* `insertIndex`: the zero-based position where the first imported page is inserted.
* `pdfStream`: a stream that contains the source PDF. You keep ownership of the stream, so dispose it when you are done.
* `password`: optional. Pass the password if the source PDF is protected.

{% tabs %}
{% highlight C# %}
async void ImportPagesButtonClicked(object sender, EventArgs e)
{
    using FileStream stream = File.OpenRead("Document.pdf");
    await PdfViewer.PageOrganizer.InsertPagesAsync(insertIndex: 3, pdfStream: stream);
}
{% endhighlight %}
{% endtabs %}

For a password-protected source PDF, pass the password as the third argument.

{% tabs %}
{% highlight C# %}
async void ImportProtectedPagesButtonClicked(object sender, EventArgs e)
{
    using FileStream stream = File.OpenRead("Protected.pdf");
    await PdfViewer.PageOrganizer.InsertPagesAsync(3, stream, "password");
}
{% endhighlight %}
{% endtabs %}

## When an import fails

If the source PDF cannot be opened, the import fails with the message "Unable to open the source PDF for import. The file may be corrupt or require a password." Check that the file is a valid PDF, and pass its password if it is protected.

N> When [CanImport](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, the import controls are disabled in the Organize Pages view.

## See Also

- Organize Pages in .NET MAUI PDF Viewer
- Extract pages
- Reorder pages
- Programmatic support for Organize Pages
