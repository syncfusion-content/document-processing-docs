---
layout: post
title: Clipboard Actions in .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to cut, copy, and paste content, and control local paste behavior in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Clipboard Actions in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) supports clipboard actions that move selected content through the editor's clipboard. You can cut, copy, and paste content programmatically, and control how pasted content is formatted.

## Cut content

Use the [`CutAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CutAsync) method to cut the selected content to the editor's clipboard.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Cut" Grid.Row="1" Clicked="OnCutClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnCutClicked(object? sender, EventArgs e)
{
    await documentEditor.CutAsync();
}

{% endhighlight %}
{% endtabs %}

## Copy content

Use the [`CopyAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CopyAsync) method to copy the selected content to the editor's clipboard. The selection is left unchanged.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Copy" Grid.Row="1" Clicked="OnCopyClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnCopyClicked(object? sender, EventArgs e)
{
    await documentEditor.CopyAsync();
}

{% endhighlight %}
{% endtabs %}

## Paste content

Use the [`PasteAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_PasteAsync_System_Nullable_Syncfusion_Maui_DocumentEditor_PasteOption__) method to paste the content of the editor's clipboard at the current selection. The optional `option` parameter of type [`PasteOption`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.PasteOption.html) sets the paste formatting. When `option` is `null`, the paste uses the default behavior, which keeps the source formatting.

The [`PasteOption`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.PasteOption.html) enum supports the following values:

* [`KeepSourceFormatting`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.PasteOption.html#Syncfusion_Maui_DocumentEditor_PasteOption_KeepSourceFormatting) – Keeps the formatting of the copied content.
* [`MergeFormatting`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.PasteOption.html#Syncfusion_Maui_DocumentEditor_PasteOption_MergeFormatting) – Merges the copied content with the formatting at the destination.
* [`TextOnly`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.PasteOption.html#Syncfusion_Maui_DocumentEditor_PasteOption_TextOnly) – Pastes the copied content as unformatted text.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Paste as Text" Grid.Row="1" Clicked="OnPasteTextClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnPasteTextClicked(object? sender, EventArgs e)
{
    await documentEditor.PasteAsync(PasteOption.KeepSourceFormatting);
    // Or merge with destination formatting:
    // await documentEditor.PasteAsync(PasteOption.MergeFormatting);
    // Or paste as unformatted text:
    // await documentEditor.PasteAsync(PasteOption.TextOnly);
}

{% endhighlight %}
{% endtabs %}


## Local paste

The [`EnableLocalPaste`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EnableLocalPaste) property (default `true`) controls whether content copied in the editor is pasted from the editor's own clipboard.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         EnableLocalPaste="False" />

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor
{
    EnableLocalPaste = false
};

this.Content = documentEditor ;

{% endhighlight %}
{% endtabs %}
