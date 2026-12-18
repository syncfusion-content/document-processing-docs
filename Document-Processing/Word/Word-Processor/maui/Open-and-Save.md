---
layout: post
title: Open and Save Documents in .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to create, open, and save documents in the Syncfusion® .NET MAUI DOCX Editor control, and about the supported file formats.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Open and Save Documents in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) lets users create new documents, open existing documents, and save their changes in the supported file formats.

## Supported file formats

The [DocumentFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentFormat.html) enumeration specifies the file format of a document. It supports the following values:

 * [SFDT](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentFormat.html#Syncfusion_Maui_DocumentEditor_DocumentFormat_SFDT) – Syncfusion Document Text (.sfdt), the editor's own JSON-based format.
 * [Docx](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentFormat.html#Syncfusion_Maui_DocumentEditor_DocumentFormat_Docx) – Word document (.docx).
 * [Dotx](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentFormat.html#Syncfusion_Maui_DocumentEditor_DocumentFormat_Dotx) – Word template (.dotx).
 * [Txt](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentFormat.html#Syncfusion_Maui_DocumentEditor_DocumentFormat_Txt) – Plain text (.txt).

N> All documents are opened and saved on the device, so no network connection is required.

## Create a new document

Use the [NewDocumentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_NewDocumentAsync) method to create a new blank document. Unsaved changes in the current document are discarded without a prompt.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.NewDocumentAsync();

{% endhighlight %}
{% endtabs %}

## Open a document

### Open a document using the file picker

Use the [OpenDocumentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_OpenDocumentAsync) method without parameters to show the platform file picker and open the document chosen by the user. The method returns `true` if the document was opened, and `false` if the user canceled the picker or a [`DocumentOpening`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DocumentOpening) handler canceled the open.

{% tabs %}
{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

bool opened = await documentEditor.OpenDocumentAsync();

{% endhighlight %}
{% endtabs %}

### Open a document from a stream

Use the [OpenDocumentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_OpenDocumentAsync) method with a `Stream`, a [`DocumentFormat`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentFormat.html), and an optional document name to open a document without showing the file picker. If the name has no extension, the extension of the specified format is added.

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

N> If opening fails, the DOCX Editor raises the [DocumentOpenFailed](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DocumentOpenFailed) event, keeps the current document, and throws the error.

## Save a document

### Save

Use the [SaveDocumentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SaveDocumentAsync) method to save the document to the file it was opened from or last saved to, in the format of that file's extension. The save picker is shown instead when the document has no file to save to, such as a new document, a document opened from a stream, or a file in a format that can't be saved, such as DOC or RTF.

{% tabs %}
{% highlight C#  %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.SaveDocumentAsync();

{% endhighlight %}
{% endtabs %}

### Save as

Use the [SaveAsDocumentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SaveAsDocumentAsync) method to show the save picker and save the document to the location and file type chosen by the user. The suggested format is the format of the current file, or DOCX for a new document. The method returns `false` if the user canceled the picker.

{% tabs %}
{% highlight C#  %}

using Syncfusion.Maui.DocumentEditor;

bool saved = await documentEditor.SaveAsDocumentAsync();

{% endhighlight %}
{% endtabs %}

N> The save picker offers the DOCX, DOTX, SFDT, and TXT file types.

### Save the current file

Use the [SaveDocumentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SaveDocumentAsync) method to save the document to the file it was opened from or last saved to. If the document has no writable destination, such as a new document, the save picker is shown. It returns `true` when the document is saved and `false` when the save is canceled. Use the [IsDirty](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_IsDirty) property to check whether the document has unsaved changes.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

if (documentEditor.IsDirty)
{
    bool saved = await documentEditor.SaveDocumentAsync();
}

{% endhighlight %}
{% endtabs %}

## Document events

The DOCX Editor raises the following events when documents are opened and saved:

 * [DocumentOpening](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DocumentOpening) – Occurs before a document is opened. [DocumentLoadingEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentLoadingEventArgs.html) provides [Format](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentLoadingEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentLoadingEventArgs_Format) and [SourcePath](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentLoadingEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentLoadingEventArgs_SourcePath). Set [Cancel](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentLoadingEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentLoadingEventArgs_Cancel) to `true` to stop the document from opening.
 * [DocumentOpened](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DocumentOpened) – Occurs after a document is opened or a new document is created. [DocumentLoadedEventArgs](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentLoadedEventArgs.html) provides [Format](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentLoadedEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentLoadedEventArgs_Format), [SourcePath](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentLoadedEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentLoadedEventArgs_SourcePath), and `IsSuccess`.
 * [DocumentOpenFailed](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DocumentOpenFailed) – Occurs when opening a document fails. [`DocumentOpenFailedEventArgs`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentOpenFailedEventArgs.html) provides [`Format`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentOpenFailedEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentOpenFailedEventArgs_Format), [`SourcePath`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentOpenFailedEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentOpenFailedEventArgs_SourcePath), and [`Error`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentOpenFailedEventArgs.html#Syncfusion_Maui_DocumentEditor_DocumentOpenFailedEventArgs_Error).

{% tabs %}
{% highlight XAML %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         DocumentOpening="OnDocumentOpening"
                         DocumentOpened="OnDocumentOpened"
                         DocumentOpenFailed="OnDocumentOpenFailed" />

{% endhighlight %}

{% highlight C#  %}

using Syncfusion.Maui.DocumentEditor;
using System.Diagnostics;

documentEditor.DocumentOpening += OnDocumentOpening;
documentEditor.DocumentOpened += OnDocumentOpened;
documentEditor.DocumentOpenFailed += OnDocumentOpenFailed;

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

{% endhighlight %}
{% endtabs %}

## Document name and unsaved changes

The [`DocumentName`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DocumentName) property holds the name of the document. It is used as the default file name when saving and is updated with the name of each opened document unless the app sets it.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         DocumentName="Report" />

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.DocumentName = "Report" ;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

## Unsaved changes

Use the read-only [`IsDirty`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_IsDirty) property to determine whether the document contains unsaved changes.

{% tabs %}
{% highlight XAML  %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Check Unsaved Changes" Grid.Row="1" Clicked="OnCheckUnsavedChangesClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnCheckUnsavedChangesClicked(object? sender, EventArgs e)
{
    bool hasUnsavedChanges = documentEditor.IsDirty;
}

{% endhighlight %}
{% endtabs %}

## Read-only mode

Set the [`IsReadOnly`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_IsReadOnly) property to `true` to prevent the user from editing the document.

{% tabs %}
{% highlight XAML  %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         IsReadOnly="True" />

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor();
documentEditor.IsReadOnly = true;
this.Content = documentEditor;

{% endhighlight %}
{% endtabs %}

![IsRead Only](images\IsRead-Only.png)

## Print the document

Use the [`PrintAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_PrintAsync_Syncfusion_Maui_DocumentEditor_PrintOptions_) method to print the document with the system print dialog. The [`Printing`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_Printing) event is raised before printing and can be canceled.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Print Document"
            Grid.Row="1"
            Clicked="OnPrintDocumentClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnPrintDocumentClicked(object? sender, EventArgs e)
{
    await documentEditor.PrintAsync();
}

{% endhighlight %}
{% endtabs %}
