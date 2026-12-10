---
layout: post
title: Open and Save Documents in .NET MAUI Document Editor | Syncfusion®
description: Learn how to create, open, and save documents in the Syncfusion® .NET MAUI Document Editor control, and about the supported file formats.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Open and Save Documents in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) lets you create a new document, open an existing document, and save the edited document in the supported file formats.

## Supported file formats

The `DocumentFormat` enumeration lists the file formats that the Document Editor can open and save.

| DocumentFormat | File type | Description |
|---|---|---|
| `SFDT` | .sfdt | Syncfusion Document Format, the editor's own JSON-based format. |
| `Docx` | .docx | Word Open XML document. |
| `Dotx` | .dotx | Word Open XML template. |
| `Txt` | .txt | Plain text. |

## Create a new document

Use the `NewDocumentAsync` method to create a new blank document. Unsaved changes in the current document are discarded without a prompt.

{% tabs %}
{% highlight XAML hl_lines="1" %}

<editor:SfDocumentEditor x:Name="documentEditor" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.NewDocumentAsync();

{% endhighlight %}
{% endtabs %}

## Open a document

### Open a document using the file picker

Use the `OpenDocumentAsync` method without parameters to show the platform file picker and open the document chosen by the user. The method returns `true` if the document was opened, and `false` if the user canceled the picker or a `DocumentOpening` handler canceled the open.

{% tabs %}
{% highlight XAML hl_lines="1" %}

<editor:SfDocumentEditor x:Name="documentEditor" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.OpenDocumentAsync();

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

N> Word documents opened from a stream are converted by a conversion service, so a network connection is required. Place the file in the `Resources/Raw` folder of the project so that `FileSystem.OpenAppPackageFileAsync` can read it.

N> If the open fails, the document editor raises the `DocumentOpenFailed` event, keeps the current document, and throws the error.

## Save a document

### Save

Use the `SaveDocumentAsync` method to save the document to the file it was opened from or last saved to. The document is saved in the format of the file's extension. If the document has no writable destination, such as a new document, a document opened from a stream, or a file , the save picker is shown.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.SaveDocumentAsync();

{% endhighlight %}
{% endtabs %}

### Save as

Use the `SaveAsDocumentAsync` method to show the save picker and save the document to the location and file type chosen by the user. The suggested format is that of the current file, or DOCX for a new document. The method returns `false` if the user canceled the picker.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.SaveAsDocumentAsync();

{% endhighlight %}
{% endtabs %}

N> The save picker offers the DOCX, DOTX, SFDT and TXT file types. A document opened as RTF cannot be saved as RTF.

## Document events

| Event | Description |
|---|---|
| `DocumentOpening` | Occurs before a document is opened. Set `Cancel` to `true` in `DocumentLoadingEventArgs` to cancel the open. `Format` and `SourcePath` give the format and the source of the document. |
| `DocumentOpened` | Occurs after a document is opened or a new document is created. `DocumentLoadedEventArgs` provides `Format`, `SourcePath` and `IsSuccess`. |
| `DocumentOpenFailed` | Occurs when opening a document fails. `DocumentOpenFailedEventArgs` provides `Format`, `SourcePath` and `Error`. |

{% tabs %}
{% highlight XAML hl_lines="2 3 4" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         DocumentOpening="OnDocumentOpening"
                         DocumentOpened="OnDocumentOpened"
                         DocumentOpenFailed="OnDocumentOpenFailed" />

{% endhighlight %}

{% highlight C# hl_lines="3 4 5" %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.DocumentOpening += OnDocumentOpening;
documentEditor.DocumentOpened += OnDocumentOpened;
documentEditor.DocumentOpenFailed += OnDocumentOpenFailed;

private void OnDocumentOpening(object? sender, DocumentLoadingEventArgs e)
{
    // Set e.Cancel = true to stop the document from opening.
    string info = $"Format={e.Format} Source={e.SourcePath} Cancel={e.Cancel}";
    e.Cancel = e.Format == DocumentFormat.Txt;
}

private void OnDocumentOpened(object? sender, DocumentLoadedEventArgs e)
{
    string info = $"Format={e.Format} Source={e.SourcePath} ";
}

private void OnDocumentOpenFailed(object? sender, DocumentOpenFailedEventArgs e)
{
    string info = $"Format={e.Format} Source={e.SourcePath} Error={e.Error.Message}";
}

{% endhighlight %}
{% endtabs %}
