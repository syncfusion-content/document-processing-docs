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

Import pages from another PDF to combine several files before you save the result. For example, you can add the signature pages from a second file to the end of a contract. Imported pages appear as thumbnails in the Organize Pages view, so you can reorder, rotate, or remove them like any other page before you save.

## Import pages in code

To import pages in code, call [InsertPagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The method takes the following arguments:

* `insertIndex`: the zero-based position where the first imported page is inserted. It cannot be greater than the page count, so pass `PdfViewer.PageCount` to add the pages at the end.
* `pdfStream`: a stream that contains the source PDF.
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

If the source PDF cannot be opened, the import fails with the following message: "Unable to open the source PDF for import. The file may be corrupt or require a password."

N> When [CanImport](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, calling `InsertPagesAsync` throws an `InvalidOperationException`.

## Import Document is a custom toolbar button

The Organize Pages view has no built-in import button, so pages can be imported in the view only after your app adds an **Import Document** button to its toolbar. The button chooses a PDF file and passes it to `InsertPagesAsync`. You decide the button's label and icon. Without the button, import pages in code as described above.

Add the button after the viewer is initialized, for example in the `DocumentLoaded` handler, as described in [Customize the Toolbar](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar-customization). On desktop, add the button to the `PageOrganizerCommandToolbar`. On Android and iOS, add it to the `PageOrganizerMobileCommandToolbar`.

{% tabs %}
{% highlight C# %}
void AddImportDocumentButton()
{
    Button importButton = new Button
    {
        Text = "Import Document"
    };
    importButton.Clicked += ImportDocumentButtonClicked;

    PdfViewer.Toolbars?.GetByName("PageOrganizerCommandToolbar")?.Items?.Add(
        new Syncfusion.Maui.PdfViewer.ToolbarItem(importButton, "ImportDocument"));
}

async void ImportDocumentButtonClicked(object sender, EventArgs e)
{
    FileResult? file = await FilePicker.Default.PickAsync(new PickOptions { PickerTitle = "Select a PDF to import" });
    if (file == null)
        return;

    using Stream source = await file.OpenReadAsync();
    await PdfViewer.PageOrganizer.InsertPagesAsync(PdfViewer.PageCount, source);
}
{% endhighlight %}
{% endtabs %}

To import pages with the button, follow these steps.

1. Open the Organize Pages view.
2. Choose **Import Document** in the toolbar. This is the button that your app added.
3. Select the PDF file that contains the pages you want in the file picker. The pages are added to the document and appear as thumbnails in the grid.
4. Organize the imported pages as needed. Use **Reorder pages** to move them, and **Undo** to reverse the import.
5. Choose **Save** to apply the changes to the open document. To generate a new PDF instead, use the Save As button described in Save organized pages.

![Import pages from another PDF in the Organize Pages view](Images/Organize-Pages/import-pages.png)

N> The Import Document button is not built in, so it is not disabled by [CanImport](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html). Hide or disable your Import Document button when `CanImport` is `false`.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Reorder pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-reorder-pages)
- [Extract pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-extract-pages)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
