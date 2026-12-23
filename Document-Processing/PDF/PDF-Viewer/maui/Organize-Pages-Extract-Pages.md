---
layout: post
title: Extract Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to extract selected pages into a new PDF from the Organize Pages view of the Syncfusion® .NET MAUI PDF Viewer, without changing the document.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Extract Pages in .NET MAUI PDF Viewer

Extract the pages you need into a new PDF, for example to share a few pages without the rest of the document. Extracting creates a separate file, so the document you are organizing is not changed.

## Extract pages in code

To extract pages in code, call [ExtractPagesAsStreamAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with the zero-based indexes of the pages. The method returns a stream that contains the new PDF. Dispose the stream after you have saved it.

{% tabs %}
{% highlight C# %}
async void ExtractPagesInCode()
{
    int[] pagesToExtract = { 2, 3, 4 };
    using Stream extracted = await PdfViewer.PageOrganizer.ExtractPagesAsStreamAsync(pagesToExtract);
    using FileStream file = File.Create(Path.Combine(FileSystem.AppDataDirectory, "Extracted.pdf"));
    await extracted.CopyToAsync(file);
}
{% endhighlight %}
{% endtabs %}

N> Extracting requires a loaded document. When [CanExtractPages](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, calling `ExtractPagesAsStreamAsync` throws an `InvalidOperationException`.

## Extract Pages is a custom toolbar button

The Organize Pages view has no built-in extract button, so pages can be extracted in the view only after your app adds an **Extract Pages** button to its toolbar. The button reads the selected pages, and your handler saves the new PDF. You decide the button's label and icon, and where the new file is saved. Without the button, extract pages in code as described above.

Add the button after the viewer is initialized, for example in the `DocumentLoaded` handler, as described in [Customize the Toolbar](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/toolbar-customization). On desktop, add the button to the `PageOrganizerCommandToolbar`. On Android and iOS, add it to the `PageOrganizerMobileCommandToolbar`.

{% tabs %}
{% highlight C# %}
void AddExtractPagesButton()
{
    Button extractButton = new Button
    {
        Text = "Extract Pages"
    };
    extractButton.Clicked += ExtractPagesButtonClicked;

    PdfViewer.Toolbars?.GetByName("PageOrganizerCommandToolbar")?.Items?.Add(
        new Syncfusion.Maui.PdfViewer.ToolbarItem(extractButton, "ExtractPages"));
}

async void ExtractPagesButtonClicked(object sender, EventArgs e)
{
    int[] selectedPages = PdfViewer.PageOrganizer.GetSelectedPageIndexes();
    if (selectedPages.Length == 0)
        return;

    using Stream extracted = await PdfViewer.PageOrganizer.ExtractPagesAsStreamAsync(selectedPages);
    using FileStream file = File.Create(Path.Combine(FileSystem.AppDataDirectory, "Extracted.pdf"));
    await extracted.CopyToAsync(file);
}
{% endhighlight %}
{% endtabs %}

To extract pages with the button, follow these steps.

1. Select the pages to extract in the Organize Pages view.
2. Choose **Extract Pages** in the toolbar. This is the button that your app added. In the sample toolbar shown here, it is the page-with-arrow icon next to **Redo**.
3. Your handler writes the selected pages to a new PDF. The document you are organizing stays as it was.

![Extract pages from the Organize Pages view](Images/Organize-Pages/extract-pages.png)

N> The Extract Pages button is not built in, so it is not disabled by [CanExtractPages](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html). Hide or disable your Extract Pages button when `CanExtractPages` is `false`.

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Import pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-import-pages)
- [Save organized pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-save)
- [Programmatic support for Organize Pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-programmatic-support)
