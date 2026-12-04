---
layout: post
title: Save Organized Pages in .NET MAUI PDF Viewer | Syncfusion
description: Learn how to save changes made in the Organize Pages view and how to save an organized document with Save As in the Syncfusion® .NET MAUI PDF Viewer (SfPdfViewer) control.
platform: document-processing
control: SfPdfViewer
documentation: ug
keywords: .net maui pdf viewer, .net maui view pdf, pdf viewer in .net maui, .net maui open pdf, maui pdf viewer, maui pdf view
---

# Save Organized Pages in .NET MAUI PDF Viewer

After you finish organizing pages, you can apply the changes to the open document with **Save**, or generate a new PDF with **Save As**. Use **Save** to keep working on the same document. Use **Save As** when you need a separate file, for example to share or upload the organized PDF.

N> Organize Pages is available on Android, iOS, macOS (Mac Catalyst), and Windows. On desktop, **Save** and **Save As** are in the footer of the Organize Pages view. On Android and iOS, they are in the **More options** menu of the Organize Pages view.

## Save changes to the open document

Choose **Save** to apply all page changes to the open document. The viewer reloads the document with the new page order, rotations, and content, and the Organize Pages view closes.

To write the saved document to a file, use [Save a Document](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/save-a-document) after the changes are applied.

## Save As

Choose **Save As** to generate a new PDF that contains all current page changes. The viewer creates the PDF and raises the [SaveAsRequested](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html#Syncfusion_Maui_PdfViewer_PageOrganizer_SaveAsRequested) event. Your event handler receives the PDF data and a suggested file name, and decides where to save the file.

Subscribe to the event before users can choose **Save As**. If no handler is subscribed, the operation fails with the message "Handle the SaveAsRequested event to choose where to save the organized PDF."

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
<td>The organized PDF as a <code>ReadOnlyMemory&lt;byte&gt;</code>. The data is owned by the event arguments, so write it during the event.</td>
</tr>
</table>

The following example subscribes to the event and writes the organized PDF to the app data folder.

{% tabs %}
{% highlight C# hl_lines="1 6" %}
PdfViewer.PageOrganizer.SaveAsRequested += OnSaveAsRequested;

private async void OnSaveAsRequested(object? sender, PageOrganizerSaveAsEventArgs e)
{
    string filePath = Path.Combine(FileSystem.AppDataDirectory, e.SuggestedFileName);
    await File.WriteAllBytesAsync(filePath, e.PdfData.ToArray());
}
{% endhighlight %}
{% endtabs %}

To generate the organized PDF in code, call [SaveAsAsync](https://help.syncfusion.com/cr/document-processing/Syncfusion.Maui.PdfViewer.PageOrganizer.html). The method raises `SaveAsRequested` with the generated PDF.

{% tabs %}
{% highlight C# %}
await PdfViewer.PageOrganizer.SaveAsAsync();
{% endhighlight %}
{% endtabs %}

## See Also

- [Organize Pages in .NET MAUI PDF Viewer](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-overview)
- [Organize Pages events](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-events)
- [Save a Document](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/save-a-document)
- [Import and extract pages](https://help.syncfusion.com/document-processing/pdf/pdf-viewer/maui/organize-pages-import-extract)
