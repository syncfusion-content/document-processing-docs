---
layout: post
title: Insert Content in .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to insert text, fields, page numbers, tables of contents, text boxes, footnotes, and endnotes in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Insert Content in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) can insert text, fields, page numbers, a table of contents, footnotes, and endnotes at the cursor. Call these methods after the `EditorReady` event is raised.

## Insert text

Use the [`InsertTextAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertTextAsync_System_String_) method to insert text at the cursor. It replaces the selection and is a single undo step.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Text" Grid.Row="1" Clicked="OnInsertTextClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertTextClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertTextAsync("Hello World");
}

{% endhighlight %}
{% endtabs %}

![Insert Text](images\insert-text.png)

## Insert a field

Use the [`InsertFieldAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertFieldAsync_System_String_System_String_) method to insert a field with the field code, for example `DATE`. The optional `result` parameter sets the text shown for the field. When it is `null`, the editor calculates it.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Date Field" Grid.Row="1" Clicked="OnInsertFieldClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertFieldClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertFieldAsync(
            "DATE",
            DateTime.Now.ToString("MM/dd/yyyy"));
}

{% endhighlight %}
{% endtabs %}

![Insert Text](images\insert-field.png)

## Insert a page number

Use the [`InsertPageNumberAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertPageNumberAsync_System_String_) method to insert a page number. The optional `numberFormat` parameter sets the format. When it is `null`, the default format is used.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Page Number" Grid.Row="1" Clicked="OnInsertPageNumberClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertPageNumberClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertPageNumberAsync();
}

{% endhighlight %}
{% endtabs %}

## Table of contents

Use the [`InsertTableOfContentsAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertTableOfContentsAsync_Syncfusion_Maui_DocumentEditor_TableOfContentsOptions_) method to insert a table of contents. Pass a [`TableOfContentsOptions`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableOfContentsOptions.html) object to change [`StartLevel`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableOfContentsOptions.html#Syncfusion_Maui_DocumentEditor_TableOfContentsOptions_StartLevel) (default 1), [`EndLevel`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableOfContentsOptions.html#Syncfusion_Maui_DocumentEditor_TableOfContentsOptions_EndLevel) (default 3), [`IncludeHyperlink`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableOfContentsOptions.html#Syncfusion_Maui_DocumentEditor_TableOfContentsOptions_IncludeHyperlink), [`IncludePageNumber`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableOfContentsOptions.html#Syncfusion_Maui_DocumentEditor_TableOfContentsOptions_IncludePageNumber), [`RightAlignPageNumber`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableOfContentsOptions.html#Syncfusion_Maui_DocumentEditor_TableOfContentsOptions_RightAlignPageNumber), [`IncludeOutlineLevels`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableOfContentsOptions.html#Syncfusion_Maui_DocumentEditor_TableOfContentsOptions_IncludeOutlineLevels), and [`TabLeader`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableOfContentsOptions.html#Syncfusion_Maui_DocumentEditor_TableOfContentsOptions_TabLeader). Use the [`UpdateTableOfContentsAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_UpdateTableOfContentsAsync) method to update the table of contents at the selection.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Table of Contents" Grid.Row="1" Clicked="OnInsertTocClicked" />
</Grid>

{% endhighlight %}

{% highlight C#  %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertTocClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertTableOfContentsAsync(new TableOfContentsOptions { StartLevel = 1, EndLevel = 2 });
    await documentEditor.UpdateTableOfContentsAsync();
}

{% endhighlight %}
{% endtabs %}

![Table Of Contents](images\table-of-contents.png)

## Footnotes, endnotes, and text boxes

### Insert footnote

Use the [`InsertFootnoteAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertFootnoteAsync) method to insert a footnote at the current selection in the document.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Footnote" Grid.Row="1" Clicked="OnInsertFootnoteClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertFootnoteClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertFootnoteAsync();
}

{% endhighlight %}
{% endtabs %}

### Insert endnote

Use the [`InsertEndnoteAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertEndnoteAsync) method to insert an endnote at the current selection in the document.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Endnote" Grid.Row="1" Clicked="OnInsertEndnoteClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertEndnoteClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertEndnoteAsync();
}

{% endhighlight %}
{% endtabs %}

### Insert text box

Use the [`InsertTextBoxAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertTextBoxAsync) method to open the editor's dialog for inserting a text box into the document.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Text Box" Grid.Row="1" Clicked="OnInsertTextBoxClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertTextBoxClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertTextBoxAsync();
}

{% endhighlight %}
{% endtabs %}

## Open a dialog

Use the [`ShowDialogAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ShowDialogAsync_Syncfusion_Maui_DocumentEditor_DocumentDialogType_) method with a [`DocumentDialogType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.DocumentDialogType.html) value to open a dialog of the editor. The supported values are `Hyperlink`, `Table`, `Bookmark`, `TableOfContents`, `PageSetup`, `ContentControlProperties`, `PictureContentControl`, `DatepickerContentControl`, `Columns`, `List`, `Style`, `Styles`, `Paragraph`, `Font`, `TableProperties`, `BordersAndShading`, `TableOptions`, and `TextBox`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Page Setup" Grid.Row="1" Clicked="OnPageSetupClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnPageSetupClicked(object? sender, EventArgs e)
{
    await documentEditor.ShowDialogAsync(DocumentDialogType.PageSetup);
}

{% endhighlight %}
{% endtabs %}

![Show Dialogue](images\show-dialogue.png)