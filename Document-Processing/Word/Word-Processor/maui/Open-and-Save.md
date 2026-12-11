---
layout: post
title: Open and Save Documents in .NET MAUI Document Editor | Syncfusion®
description: Learn how to create, open, and save documents in the Syncfusion® .NET MAUI Document Editor control, and about the supported file formats.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Open and Save Documents in .NET MAUI Document Editor

The `.NET MAUI Document Editor` lets users create new documents, open existing documents, and save their changes in the supported file formats.

## Supported file formats

The `DocumentFormat` enumeration specifies the file format of a document. It supports the following values:

 * `SFDT` – Syncfusion Document Text (.sfdt), the editor's own JSON-based format.
 * `Docx` – Word document (.docx).
 * `Dotx` – Word template (.dotx).
 * `Txt` – Plain text (.txt).
 * `Rtf` – Rich Text Format (.rtf).

N> All documents are opened and saved on the device, so no network connection is required.

## Create a new document

Use the `NewDocumentAsync` method to create a new blank document. Unsaved changes in the current document are discarded without a prompt.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.NewDocumentAsync();

{% endhighlight %}
{% endtabs %}

## Open a document

### Open a document using the file picker

Use the `OpenDocumentAsync` method without parameters to show the platform file picker and open the document chosen by the user. The method returns `true` if the document was opened, and `false` if the user canceled the picker or a `DocumentOpening` handler canceled the open.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

bool opened = await documentEditor.OpenDocumentAsync();

{% endhighlight %}
{% endtabs %}

### Open a document from a stream

Use the `OpenDocumentAsync` method with a `Stream`, a `DocumentFormat`, and an optional document name to open a document without showing the file picker. If the name has no extension, the extension of the specified format is added.

{% tabs %}
{% highlight C# hl_lines="6 7 8 9" %}

using Syncfusion.Maui.DocumentEditor;

using Stream stream =
    await FileSystem.OpenAppPackageFileAsync("GettingStarted.docx");

await documentEditor.OpenDocumentAsync(
    stream,
    DocumentFormat.Docx,
    "GettingStarted.docx");

{% endhighlight %}
{% endtabs %}

N> Place the file in the `Resources/Raw` folder of the project so that `FileSystem.OpenAppPackageFileAsync` can read it.

N> If opening fails, the Document Editor raises the `DocumentOpenFailed` event, keeps the current document, and throws the error.

## Save a document

### Save

Use the `SaveDocumentAsync` method to save the document to the file it was opened from or last saved to, in the format of that file's extension. The save picker is shown instead when the document has no file to save to, such as a new document, a document opened from a stream, or a file in a format that can't be saved, such as DOC or RTF.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.SaveDocumentAsync();

{% endhighlight %}
{% endtabs %}

### Save as

Use the `SaveAsDocumentAsync` method to show the save picker and save the document to the location and file type chosen by the user. The suggested format is the format of the current file, or DOCX for a new document. The method returns `false` if the user canceled the picker.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

bool saved = await documentEditor.SaveAsDocumentAsync();

{% endhighlight %}
{% endtabs %}

N> The save picker offers the DOCX, DOTX, SFDT, and TXT file types.

### Save to a stream

Use the `SaveAsync` method with a `DocumentFormat` to get the document as a stream without showing the save picker, for example to upload it or store it in your own location.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

using Stream stream = await documentEditor.SaveAsync(DocumentFormat.Docx);

string path = Path.Combine(FileSystem.AppDataDirectory, "Document.docx");
using FileStream file = File.Create(path);
await stream.CopyToAsync(file);

{% endhighlight %}
{% endtabs %}

N> The `SaveAsync` method does not raise the `DocumentSaving` and `DocumentSaved` events and does not mark the document as saved. Saving as `Rtf` throws a `NotSupportedException`.

## Document events

The Document Editor raises the following events when documents are opened and saved:

 * `DocumentOpening` – Occurs before a document is opened. `DocumentLoadingEventArgs` provides `Format` and `SourcePath`. Set `Cancel` to `true` to stop the document from opening.
 * `DocumentOpened` – Occurs after a document is opened or a new document is created. `DocumentLoadedEventArgs` provides `Format`, `SourcePath`, and `IsSuccess`.
 * `DocumentOpenFailed` – Occurs when opening a document fails. `DocumentOpenFailedEventArgs` provides `Format`, `SourcePath`, and `Error`.
 * `DocumentSaving` – Occurs before a document is saved with `SaveDocumentAsync` or `SaveAsDocumentAsync`. `DocumentSavingEventArgs` provides `Format` and `DestinationPath`. Set `Cancel` to `true` to stop the save.
 * `DocumentSaved` – Occurs after a document is saved with `SaveDocumentAsync` or `SaveAsDocumentAsync`. `DocumentSavedEventArgs` provides `Format`, `DestinationPath`, and `IsSuccess`.

{% tabs %}
{% highlight XAML hl_lines="2 3 4 5 6" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         DocumentOpening="OnDocumentOpening"
                         DocumentOpened="OnDocumentOpened"
                         DocumentOpenFailed="OnDocumentOpenFailed"
                         DocumentSaving="OnDocumentSaving"
                         DocumentSaved="OnDocumentSaved" />

{% endhighlight %}

{% highlight C# hl_lines="4 5 6 7 8" %}

using Syncfusion.Maui.DocumentEditor;
using System.Diagnostics;

documentEditor.DocumentOpening += OnDocumentOpening;
documentEditor.DocumentOpened += OnDocumentOpened;
documentEditor.DocumentOpenFailed += OnDocumentOpenFailed;
documentEditor.DocumentSaving += OnDocumentSaving;
documentEditor.DocumentSaved += OnDocumentSaved;

private void OnDocumentOpening(object? sender, DocumentLoadingEventArgs e)
{
    // Stop plain text files from opening.
    e.Cancel = e.Format == DocumentFormat.Txt;
}

private void OnDocumentOpened(object? sender, DocumentLoadedEventArgs e)
{
    Debug.WriteLine($"Opened {e.SourcePath} as {e.Format}");
}

private void OnDocumentOpenFailed(object? sender, DocumentOpenFailedEventArgs e)
{
    Debug.WriteLine($"Could not open {e.SourcePath}: {e.Error.Message}");
}

private void OnDocumentSaving(object? sender, DocumentSavingEventArgs e)
{
    // Stop the document from being saved as plain text.
    e.Cancel = e.Format == DocumentFormat.Txt;
}

private void OnDocumentSaved(object? sender, DocumentSavedEventArgs e)
{
    Debug.WriteLine($"Saved to {e.DestinationPath}");
}

{% endhighlight %}
{% endtabs %}
