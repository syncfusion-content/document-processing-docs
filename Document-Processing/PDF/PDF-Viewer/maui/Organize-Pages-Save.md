---
layout: post
title: Save Organized Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to apply Organize Pages changes with Save, and how to generate a new PDF with Save As in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Save Organized Pages in .NET MAUI PDF Viewer

Page changes in the Organize Pages view are not final until you save them. **Save** applies the changes to the document that is open in the viewer. **Save As** generates a new PDF that contains the same changes, so your app can store or share it as a separate file. Use Save to keep working on the same document, and Save As when you need a separate file.

## Save changes to the open document

Choose **Save** to apply all page changes to the open document. Save is built in. On desktop, it is in the footer of the Organize Pages view, next to the count of selected pages. On Android and iOS, it is in the **More options** menu.

To write the saved document to a file, use [Save a Document](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/save-a-document) after the changes are applied.

## Generate a new PDF in code

To generate the organized PDF in code, call [SaveAsAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The method generates the PDF and raises the [SaveAsRequested](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_SaveAsRequested) event. Your handler receives the PDF and decides where the file is saved. Subscribe to the event before you call `SaveAsAsync`. The event arguments provide the following members.

<table>
<tr>
<th>Member</th>
<th>Description</th>
</tr>
<tr>
<td>SuggestedFileName</td>
<td>The suggested file name for the organized PDF. The default is <code>Organized_Document.pdf</code>. Use it as is, or let the user change it.</td>
</tr>
<tr>
<td>PdfData</td>
<td>The organized PDF as a <code>ReadOnlyMemory&lt;byte&gt;</code>.</td>
</tr>
</table>

{% tabs %}
{% highlight C# %}
void SubscribeToSaveAs()
{
    PdfViewer.PageOrganizer.SaveAsRequested += OnSaveAsRequested;
}

void OnSaveAsRequested(object? sender, PageOrganizerSaveAsEventArgs e)
{
    string filePath = Path.Combine(FileSystem.AppDataDirectory, e.SuggestedFileName);
    File.WriteAllBytes(filePath, e.PdfData.ToArray());
}

async void GenerateOrganizedPdf()
{
    await PdfViewer.PageOrganizer.SaveAsAsync();
}
{% endhighlight %}
{% endtabs %}

If no handler is subscribed, `SaveAsAsync` fails with the following message: "Handle the SaveAsRequested event to choose where to save the organized PDF."

## Save As is a custom toolbar button

The Organize Pages view has no built-in Save As button, so the footer shows only the page count and **Save**. To generate a new PDF from the view, your app adds a **Save As** button to the `PageOrganizerFooterToolbar`. The button calls `SaveAsAsync`, and the `SaveAsRequested` handler described above receives the PDF. Without the button, generate the PDF in code as described above.

On Android and iOS, the built-in toolbars have no Save As button either. Add one to the `PageOrganizerMobileCommandToolbar` in the same way if your app needs it there.

{% tabs %}
{% highlight C# %}
void AddSaveAsButton()
{
    Button saveAsButton = new Button
    {
        Text = "Save As"
    };
    saveAsButton.Clicked += SaveAsButtonClicked;

    PdfViewer.Toolbars?.GetByName("PageOrganizerFooterToolbar")?.Items?.Add(
        new Syncfusion.Maui.PdfViewer.ToolbarItem(saveAsButton, "SaveAs"));
}

async void SaveAsButtonClicked(object sender, EventArgs e)
{
    await PdfViewer.PageOrganizer.SaveAsAsync();
}
{% endhighlight %}
{% endtabs %}

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Organize Pages events](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events)
- [Save a Document](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/save-a-document)
- [Import pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-import-pages)
- [Extract pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-extract-pages)
