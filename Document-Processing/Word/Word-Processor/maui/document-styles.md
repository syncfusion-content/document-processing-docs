---
layout: post
title: Document Styles in .NET MAUI DOCX Editor | Syncfusion®
description: Learn about getting the paragraph and character styles available in a document in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Document Styles in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) lets you read the styles defined in a document, so that you can list them in your own user interface or check whether a style is available.

N> Call the style methods after the [`EditorReady`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EditorReady) event is raised and a document is loaded.

## Get styles

Use the [`GetStylesAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetStylesAsync_System_Nullable_Syncfusion_Maui_DocumentEditor_StyleType__) method to get the styles in the document as [`StyleInfo`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.StyleInfo.html) objects. Each `StyleInfo` provides the following properties:

* [`Name`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.StyleInfo.html#Syncfusion_Maui_DocumentEditor_StyleInfo_Name) – Name of the style.
* [`Type`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.StyleInfo.html#Syncfusion_Maui_DocumentEditor_StyleInfo_Type) – Type of the style, as a [`StyleType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.StyleType.html) value.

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

Use the [`GetSelectionContextAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetSelectionContextAsync) method to get a [`SelectionContext`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html). Its [`StyleName`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html#Syncfusion_Maui_DocumentEditor_SelectionContext_StyleName) property returns the name of the style at the selection. The context is built from the last state reported by the editor, so it can lag slightly behind the selection.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SelectionContext context = await documentEditor.GetSelectionContextAsync();
string styleName = context.StyleName;

{% endhighlight %}
{% endtabs %}

## Format the selection directly

The DOCX Editor also lets you apply character and paragraph formatting directly to the selection with the [`ApplyCharacterFormatAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ApplyCharacterFormatAsync_Syncfusion_Maui_DocumentEditor_CharacterFormat_) and [`ApplyParagraphFormatAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ApplyParagraphFormatAsync_Syncfusion_Maui_DocumentEditor_ParagraphFormat_) methods. Members of [`CharacterFormat`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.CharacterFormat.html) and [`ParagraphFormat`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ParagraphFormat.html) that are `null` are left unchanged. Use the [`ClearFormattingAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ClearFormattingAsync) method to clear the formatting of the selection, and [`GetSelectionFormatAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetSelectionFormatAsync) to read it.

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

Use the [`GetStyleNamesAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetStyleNamesAsync_System_Nullable_Syncfusion_Maui_DocumentEditor_StyleType__) method to get only the names of the styles. Pass a [`StyleType`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.StyleType.html) (`Paragraph`, `Character`, or `Table`) to filter the names; the default returns all styles.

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
