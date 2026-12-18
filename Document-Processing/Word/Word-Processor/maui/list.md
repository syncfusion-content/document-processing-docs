---
layout: post
title: Lists in .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to apply bulleted and numbered lists, continue or restart numbering, and adjust list indentation in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Lists in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) supports bulleted and numbered lists. You can apply a list to the selected paragraphs, choose the bullet character or numbering pattern, continue or restart numbering, change the list level, and remove the list.

N> Call the list methods after the [`EditorReady`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EditorReady) event is raised. List methods apply to the paragraphs in the current selection.

## Apply a bulleted list

Use the [`ApplyBulletAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ApplyBulletAsync_System_String_System_String_) method to apply a bulleted list to the selected paragraphs. The method accepts the bullet character and the font of the bullet. By default, the bullet value is Bullet.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Bullets" Grid.Row="1" Clicked="OnBulletsClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnBulletsClicked(object? sender, EventArgs e)
{
    // Default Symbol bullet.
    await documentEditor.ApplyBulletAsync();
}

{% endhighlight %}
{% endtabs %}

![Apply Bullets](images\apply-bullets.png)

## Apply a numbered list

Use the [`ApplyNumberingAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ApplyNumberingAsync_System_String_Syncfusion_Maui_DocumentEditor_ListLevelPattern_) method to apply a numbered list to the selected paragraphs. The method accepts a number format, in which `%1` stands for the number, and a [`ListLevelPattern`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html). By default, the format is `"%1."` and the pattern is [`ListLevelPattern.Number`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_Number). 

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Numbering" Grid.Row="1" Clicked="OnApplyNumberingClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnBulletsClicked(object? sender, EventArgs e)
{
    // 1. 2. 3.
    await documentEditor.ApplyNumberingAsync();
}

{% endhighlight %}
{% endtabs %}

![Apply Numbering](images\apply-numbering.png)

Use the ApplyNumberingAsync method with a custom number format and ListLevelPattern to apply a specific numbering style to the selected paragraphs. The following example applies lowercase alphabetical numbering (a), (b), (c).

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnBulletsClicked(object? sender, EventArgs e)
{
    // (a) (b) (c)
    await documentEditor.ApplyNumberingAsync(("%1)", ListLevelPattern.LowLetter);
}

{% endhighlight %}
{% endtabs %}

![Apply List Level Pattern](images\apply-list-level.png)

The [`ListLevelPattern`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html) enum supports the following values:

* [`Arabic`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_Arabic) – Arabic numerals (1, 2, 3).
* [`UpRoman`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_UpRoman) – Uppercase Roman numerals (I, II, III).
* [`LowRoman`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_LowRoman) – Lowercase Roman numerals (i, ii, iii).
* [`UpLetter`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_UpLetter) – Uppercase letters (A, B, C).
* [`LowLetter`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_LowLetter) – Lowercase letters (a, b, c).
* [`Ordinal`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_Ordinal) – Ordinal numerals (1st, 2nd, 3rd).
* [`Number`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_Number) – Numerals.
* [`OrdinalText`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_OrdinalText) – Ordinal words (First, Second, Third).
* [`LeadingZero`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_LeadingZero) – Numerals with a leading zero (01, 02, 03).
* [`FarEast`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_FarEast) – Far East numerals.
* [`Special`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_Special) – The special numbering pattern.
* [`KanjiDigit`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.ListLevelPattern.html#Syncfusion_Maui_DocumentEditor_ListLevelPattern_KanjiDigit) – Japanese Kanji digits.

## Change the indent

Use the [`IncreaseIndentAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_IncreaseIndentAsync) and [`DecreaseIndentAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DecreaseIndentAsync) methods to increase or decrease the left indent of the selected paragraphs.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.IncreaseIndentAsync();
await documentEditor.DecreaseIndentAsync();

{% endhighlight %}
{% endtabs %}

## Remove a list

Use the [`ClearListAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ClearListAsync) method to remove the list formatting from the selected paragraphs.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.ClearListAsync();

{% endhighlight %}
{% endtabs %}

## Check whether the selection is in a list

Use the [`GetSelectionContextAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetSelectionContextAsync) method to get a [`SelectionContext`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html). Its [`IsBulleted`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html#Syncfusion_Maui_DocumentEditor_SelectionContext_IsBulleted) and [`IsNumbered`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html#Syncfusion_Maui_DocumentEditor_SelectionContext_IsNumbered) properties indicate the type of list at the selection. The context is built from the last state reported by the editor, so it can lag slightly behind the selection.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SelectionContext context = await documentEditor.GetSelectionContextAsync();
bool isBulleted = context.IsBulleted;
bool isNumbered = context.IsNumbered;

{% endhighlight %}
{% endtabs %}


## Continue or restart numbering

Use the [`ContinueNumberingAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_ContinueNumberingAsync) method to continue the numbering of the previous list in the numbered list at the selection. Use the [`RestartNumberingAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_RestartNumberingAsync) method to restart the numbering from the beginning.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.ContinueNumberingAsync();
await documentEditor.RestartNumberingAsync();

{% endhighlight %}
{% endtabs %}
