---
layout: post
title: Duplicate Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to duplicate pages in the Organize Pages view or in code, keeping each copy's content and annotations, in the Syncfusion® .NET MAUI PDF Viewer.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Duplicate Pages in .NET MAUI PDF Viewer

Duplicate pages to reuse their content elsewhere in the same document, such as a repeated form page or a template. Each copy keeps the content and annotations of its original, so you do not have to rebuild the page.

## Duplicate pages in the view

1. Select the pages to duplicate. To duplicate one page, you can skip the selection and use that page's own action.
2. Choose **Duplicate** in the toolbar, or choose **Duplicate page** in the page's actions.
3. Each copy appears immediately after its original page.

When several pages are selected, every selected page is copied in page order. For example, if pages 1 and 2 are selected, the result is 1, copy of 1, 2, copy of 2.

## Duplicate pages in code

To duplicate pages in code, call [DuplicatePagesAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html) with the zero-based indexes of the pages to copy.

{% tabs %}
{% highlight C# %}
async void DuplicatePagesButtonClicked(object sender, EventArgs e)
{
    int[] pagesToDuplicate = { 1, 2 };
    await PdfViewer.PageOrganizer.DuplicatePagesAsync(pagesToDuplicate);
}
{% endhighlight %}
{% endtabs %}

N> When [CanDuplicate](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSettings.html) is `false`, the duplicate controls are disabled in the Organize Pages view.

## See Also

- Organize Pages in .NET MAUI PDF Viewer
- Reorder pages
- Remove pages
- Programmatic support for Organize Pages
