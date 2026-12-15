---
layout: post
title: Document Styles in .NET MAUI Document Editor | Syncfusion®
description: Learn about getting the paragraph and character styles available in a document in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Document Styles in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) lets you read the styles defined in a document, so that you can list them in your own user interface or check whether a style is available.

N> Call the style methods after the `EditorReady` event is raised and a document is loaded.

## Get styles

Use the `GetStylesAsync` method to get the styles in the document as `StyleInfo` objects. Each `StyleInfo` provides the following properties:

* `Name` – Name of the style.
* `Type` – Type of the style, as a `StyleType` value.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

IReadOnlyList<StyleInfo> styles = await documentEditor.GetStylesAsync(StyleType.Paragraph);
foreach (StyleInfo style in styles)
{
    System.Diagnostics.Debug.WriteLine($"{style.Name} ({style.Type})");
}

{% endhighlight %}
{% endtabs %}

## Get the style at the selection

Use the `GetSelectionContextAsync` method to get a `SelectionContext`. Its `StyleName` property returns the name of the style at the selection. The context is built from the last state reported by the editor, so it can lag slightly behind the selection.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SelectionContext context = await documentEditor.GetSelectionContextAsync();
string styleName = context.StyleName;

{% endhighlight %}
{% endtabs %}

## Format the selection directly

The Document Editor also lets you apply character and paragraph formatting directly to the selection with the `ApplyCharacterFormatAsync` and `ApplyParagraphFormatAsync` methods. Members of `CharacterFormat` and `ParagraphFormat` that are `null` are left unchanged. Use the `ClearFormattingAsync` method to clear the formatting of the selection, and `GetSelectionFormatAsync` to read it.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.ApplyCharacterFormatAsync(new CharacterFormat { Bold = true, FontSize = 16 });
await documentEditor.ApplyParagraphFormatAsync(new ParagraphFormat { Alignment = ParagraphAlignment.Center });

SelectionFormat format = await documentEditor.GetSelectionFormatAsync();
await documentEditor.ClearFormattingAsync();

{% endhighlight %}
{% endtabs %}


## Get style names

Use the `GetStyleNamesAsync` method to get only the names of the styles. Pass a `StyleType` (`Paragraph`, `Character`, or `Table`) to filter the names; the default returns all styles.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Get Style Names" Grid.Row="1" Clicked="OnGetStyleNamesClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnGetStyleNamesClicked(object? sender, EventArgs e)
{
    IReadOnlyList<string> paragraphStyles = await documentEditor.GetStyleNamesAsync(StyleType.Paragraph);
}

{% endhighlight %}
{% endtabs %}
