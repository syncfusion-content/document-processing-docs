---
layout: post
title: Hyperlinks in .NET MAUI DOCX Editor | Syncfusion®
description: Learn about inserting and removing hyperlinks, and handling hyperlink clicks, in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Hyperlinks in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) supports inserting hyperlinks into a document, removing them while keeping their text, and handling the click on a hyperlink in your application.

N> Call the hyperlink methods after the [`EditorReady`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EditorReady) event is raised.

## Insert a hyperlink

Use the [`InsertHyperlinkAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertHyperlinkAsync_System_String_System_String_) method to insert a hyperlink at the cursor position. The method accepts the target of the hyperlink and the text to display.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Hyperlink" Grid.Row="1" Clicked="OnInsertHyperlinkClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertHyperlinkClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertHyperlinkAsync("https://www.syncfusion.com", "Syncfusion");
}

{% endhighlight %}
{% endtabs %}

## Remove a hyperlink

Use the [`RemoveHyperlinkAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_RemoveHyperlinkAsync) method to remove the hyperlink at the selection. The display text of the hyperlink is kept in the document.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.RemoveHyperlinkAsync();

{% endhighlight %}
{% endtabs %}

## Handle hyperlink clicks

The [`HyperlinkClicked`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_HyperlinkClicked) event occurs when a hyperlink in the document is followed. The event provides [`HyperlinkEventArgs`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.HyperlinkEventArgs.html) with the following properties:

* [`Url`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.HyperlinkEventArgs.html#Syncfusion_Maui_DocumentEditor_HyperlinkEventArgs_Url) – Target of the hyperlink.
* [`LinkType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.HyperlinkEventArgs.html#Syncfusion_Maui_DocumentEditor_HyperlinkEventArgs_LinkType) – Type of the hyperlink, as a [`HyperlinkType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.HyperlinkType.html) value: `WebPage`, `Bookmark`, or `Email`.
* [`Handled`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.HyperlinkEventArgs.html#Syncfusion_Maui_DocumentEditor_HyperlinkEventArgs_Handled) – Gets or sets whether your application has handled the hyperlink. The default value is `false`.

{% tabs %}
{% highlight XAML %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         HyperlinkClicked="OnHyperlinkClicked" />

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

documentEditor.HyperlinkClicked += OnHyperlinkClicked;

private async void OnHyperlinkClicked(object? sender, HyperlinkEventArgs e)
{
    if (e.LinkType == HyperlinkType.WebPage)
    {
        e.Handled = true;
        await Launcher.OpenAsync(e.Url);
    }
}

{% endhighlight %}
{% endtabs %}
