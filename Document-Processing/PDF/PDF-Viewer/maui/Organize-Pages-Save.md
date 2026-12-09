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

Choose **Save** to apply all page changes to the open document. On desktop, **Save** is in the footer of the Organize Pages view. On Android and iOS, it is in the **More options** menu.

To write the saved document to a file, use [Save a Document](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/save-a-document) after the changes are applied.

## Generate a new PDF with Save As

Save As generates a new PDF that contains all current page changes. The viewer creates the PDF and raises the [SaveAsRequested](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_SaveAsRequested) event. Your handler receives the PDF data and a suggested file name, and decides where the file is saved.

The [PageOrganizerSaveAsEventArgs](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizerSaveAsEventArgs.html) class provides the following members.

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
<td>The organized PDF as a <code>ReadOnlyMemory&lt;byte&gt;</code>. The data belongs to the event arguments, so write it during the event.</td>
</tr>
</table>

Subscribe to the event before Save As runs. If no handler is subscribed, the operation fails with an `InvalidOperationException` that says "Handle the SaveAsRequested event to choose where to save the organized PDF."

The following example subscribes to the event and writes the organized PDF to the app data folder.

{% tabs %}
{% highlight C# %}
void SubscribeToSaveAs()
{
    PdfViewer.PageOrganizer.SaveAsRequested += OnSaveAsRequested;
}

async void OnSaveAsRequested(object? sender, PageOrganizerSaveAsEventArgs e)
{
    string filePath = Path.Combine(FileSystem.AppDataDirectory, e.SuggestedFileName);
    await File.WriteAllBytesAsync(filePath, e.PdfData.ToArray());
}
{% endhighlight %}
{% endtabs %}

To generate the organized PDF in code, call [SaveAsAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The method raises `SaveAsRequested` with the generated PDF.

{% tabs %}
{% highlight C# %}
async void SaveAsButtonClicked(object sender, EventArgs e)
{
    await PdfViewer.PageOrganizer.SaveAsAsync();
}
{% endhighlight %}
{% endtabs %}

## See Also

- Organize Pages in .NET MAUI PDF Viewer
- Organize Pages events
- [Save a Document](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/save-a-document)
- Import pages
- Extract pages
