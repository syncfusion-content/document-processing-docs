---
layout: post
title: Hyperlinks in .NET MAUI Document Editor | Syncfusion®
description: Learn about inserting and removing hyperlinks, and handling hyperlink clicks, in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Hyperlinks in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) supports inserting hyperlinks into a document, removing them while keeping their text, and handling the click on a hyperlink in your application.

N> Call the hyperlink methods after the `EditorReady` event is raised.

## Insert a hyperlink

Use the `InsertHyperlinkAsync` method to insert a hyperlink at the cursor position. The method accepts the target of the hyperlink and the text to display. If the display text is `null`, the URL is shown. The method throws an `ArgumentException` if the URL is `null`, empty, or white space.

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

Use the `RemoveHyperlinkAsync` method to remove the hyperlink at the selection. The display text of the hyperlink is kept in the document.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.RemoveHyperlinkAsync();

{% endhighlight %}
{% endtabs %}

## Handle hyperlink clicks

The `HyperlinkClicked` event occurs when a hyperlink in the document is followed. The event provides `HyperlinkEventArgs` with the following properties:

* `Url` – Target of the hyperlink.
* `LinkType` – Type of the hyperlink, as a `HyperlinkType` value: `WebPage`, `Bookmark`, or `Email`.
* `Handled` – Gets or sets whether your application has handled the hyperlink. The default value is `false`.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         HyperlinkClicked="OnHyperlinkClicked" />

{% endhighlight %}

{% highlight C# hl_lines="1 5 7 9" %}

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
