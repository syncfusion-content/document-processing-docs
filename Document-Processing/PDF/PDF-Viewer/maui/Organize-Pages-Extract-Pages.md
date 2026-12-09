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

## Extract pages in the view

1. Select the pages to extract in the Organize Pages view.
2. Choose **Extract** in the toolbar.
3. The selected pages are written to a new PDF. The document you are organizing stays as it was.

## Extract pages in code

To extract pages in code, call [ExtractPagesAsStreamAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with the zero-based indexes of the pages. The method returns a readable stream that supports seeking and starts at the beginning. The pages are written in the order of the indexes you pass. You own the returned stream, so dispose it after use.

{% tabs %}
{% highlight C# hl_lines="2 3" %}
// Extract pages 2, 3, and 4 into a new PDF and save it to the app data folder.
int[] pagesToExtract = { 2, 3, 4 };
await using Stream extracted = await PdfViewer.PageOrganizer.ExtractPagesAsStreamAsync(pagesToExtract);
using FileStream file = File.Create(Path.Combine(FileSystem.AppDataDirectory, "Extracted.pdf"));
await extracted.CopyToAsync(file);
{% endhighlight %}
{% endtabs %}

N> Extracting requires a loaded document. When [CanExtractPages](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, the extract controls are disabled in the Organize Pages view.

## See Also

- Organize Pages in .NET MAUI PDF Viewer
- Import pages
- Save pages
- Programmatic support for Organize Pages
