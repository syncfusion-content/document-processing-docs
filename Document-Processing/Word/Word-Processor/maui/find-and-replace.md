---
layout: post
title: Find and Replace in .NET MAUI Document Editor | Syncfusion®
description: Learn about finding and replacing text, search options, and the search highlight color in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Find and Replace in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) supports searching for text in a document, moving between the matches, and replacing one or all matches.

## Find text

Use the `FindAsync` method to select the first match of the specified text. The method returns the total number of matches in the document.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Find" Grid.Row="1" Clicked="OnFindClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnFindClicked(object? sender, EventArgs e)
{
    int matches = await documentEditor.FindAsync("Syncfusion");
}

{% endhighlight %}
{% endtabs %}

## Navigate between matches

Use the `FindNextAsync` method to move the selection to the next match, and the `FindPreviousAsync` method to move to the previous match. Both methods wrap around at the end or start of the document, and return the total number of matches.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.FindAsync("Syncfusion");
await documentEditor.FindNextAsync("Syncfusion");
await documentEditor.FindPreviousAsync("Syncfusion");

{% endhighlight %}
{% endtabs %}

## Search options

Use the `FindOptions` class to control how the text is matched. All find and replace methods accept it as an optional parameter.

* `MatchCase` – Matches the case of the text when `true`. The default value is `false`.
* `WholeWord` – Matches whole words only when `true`. The default value is `false`.

{% tabs %}
{% highlight C# hl_lines="3 4 5 6" %}

using Syncfusion.Maui.DocumentEditor;

FindOptions options = new FindOptions
{
    MatchCase = true,
    WholeWord = true
};

int matches = await documentEditor.FindAsync("Edit", options);

{% endhighlight %}
{% endtabs %}

## Replace text

Use the `ReplaceAsync` method to replace the next match of the text, and the `ReplaceAllAsync` method to replace every match. Both methods return the number of replacements made.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

// Replace the next match.
int replaced = await documentEditor.ReplaceAsync("Hello", "Hi");

// Replace all matches.
int replacedAll = await documentEditor.ReplaceAllAsync("Hello", "Hi", new FindOptions { MatchCase = true });

{% endhighlight %}
{% endtabs %}

## Change the search highlight color

Use the `SearchHighlightColor` property to set the color used to highlight the matches. The default value is `#FFE97F`.

{% tabs %}
{% highlight XAML hl_lines="2" %}

<editor:SfDocumentEditor x:Name="documentEditor"
                         SearchHighlightColor="LightGreen" />

{% endhighlight %}

{% highlight C# hl_lines="3" %}

using Syncfusion.Maui.DocumentEditor;

SfDocumentEditor documentEditor = new SfDocumentEditor
{
    SearchHighlightColor = Colors.LightGreen
};

{% endhighlight %}
{% endtabs %}

## Show the navigation pane

Use the `ShowOptionsPaneAsync` method to show the navigation pane of the editor.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.ShowOptionsPaneAsync();

{% endhighlight %}
{% endtabs %}
