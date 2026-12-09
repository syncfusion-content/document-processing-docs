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

## Extract Pages is a custom toolbar button

The **Extract Pages** button in the Organize Pages toolbar is a custom toolbar item. The built-in Organize Pages toolbar has no extract button. Your app adds one, reads the selected pages, and saves the new PDF with the [ExtractPagesAsStreamAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) method. You decide the button's label and icon, and where the new file is saved.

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

## Extract pages in the view

To extract pages, follow these steps.

1. Select the pages to extract in the Organize Pages view.
2. Choose **Extract Pages** in the toolbar. In the sample toolbar shown here, the button is the page-with-arrow icon next to **Redo**.
3. The selected pages are written to a new PDF by your handler. The document you are organizing stays as it was.

![Extract pages from the Organize Pages view](Images/Organize-Pages/extract-pages.png)

## Extract pages in code

To extract pages in code, call [ExtractPagesAsStreamAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with the zero-based indexes of the pages. The method returns a stream that contains the new PDF. Dispose the stream after you have saved it. The handler above passes the indexes returned by [GetSelectedPageIndexes](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html), and you can pass any other list of indexes in the same way.

N> Extracting requires a loaded document. The Extract Pages button is not built in, so it is not disabled by [CanExtractPages](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html). When `CanExtractPages` is `false`, calling `ExtractPagesAsStreamAsync` throws an `InvalidOperationException`. Hide or disable your Extract Pages button in that case.

## See Also

- Organize Pages in .NET MAUI PDF Viewer
- Import pages
- Save organized pages
- Programmatic support for Organize Pages
