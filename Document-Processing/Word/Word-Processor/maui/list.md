---
layout: post
title: Lists in .NET MAUI Document Editor | Syncfusion®
description: Learn about applying bulleted and numbered lists, continuing or restarting numbering, and changing list indentation in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Lists in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) supports bulleted and numbered lists. You can apply a list to the selected paragraphs, choose the bullet character or numbering pattern, continue or restart numbering, change the list level, and remove the list.

N> Call the list methods after the `EditorReady` event is raised. List methods apply to the paragraphs in the current selection.

## Apply a bulleted list

Use the `ApplyBulletAsync` method to apply a bulleted list to the selected paragraphs. The method accepts the bullet character and the font of the bullet. By default, the bullet value is Bullet.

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

Use the `ApplyNumberingAsync` method to apply a numbered list to the selected paragraphs. The method accepts a number format, in which `%1` stands for the number, and a `ListLevelPattern`. By default, the format is `"%1."` and the pattern is `ListLevelPattern.Number`. 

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

Use the ApplyNumberingAsync method with a custom number format and ListLevelPattern to apply a specific numbering style to the selected paragraphs. The following example applies lowercase alphabetical numbering (a), b), c)).

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnBulletsClicked(object? sender, EventArgs e)
{
    // a) b) c)
    await documentEditor.ApplyNumberingAsync("%1)", ListLevelPattern.LowLetter);
}

{% endhighlight %}
{% endtabs %}

![Apply List Level Pattern](images\apply-list-level.png)

The `ListLevelPattern` enum supports the following values:

* `Arabic` – Arabic numerals (1, 2, 3).
* `UpRoman` – Uppercase Roman numerals (I, II, III).
* `LowRoman` – Lowercase Roman numerals (i, ii, iii).
* `UpLetter` – Uppercase letters (A, B, C).
* `LowLetter` – Lowercase letters (a, b, c).
* `Ordinal` – Ordinal numerals (1st, 2nd, 3rd).
* `Number` – Numerals.
* `OrdinalText` – Ordinal words (First, Second, Third).
* `LeadingZero` – Numerals with a leading zero (01, 02, 03).
* `FarEast` – Far East numerals.
* `Special` – The special numbering pattern.
* `KanjiDigit` – Japanese Kanji digits.

## Change the indent

Use the `IncreaseIndentAsync` and `DecreaseIndentAsync` methods to increase or decrease the left indent of the selected paragraphs.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.IncreaseIndentAsync();
await documentEditor.DecreaseIndentAsync();

{% endhighlight %}
{% endtabs %}

## Remove a list

Use the `ClearListAsync` method to remove the list formatting from the selected paragraphs.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.ClearListAsync();

{% endhighlight %}
{% endtabs %}

## Check whether the selection is in a list

Use the `GetSelectionContextAsync` method to get a `SelectionContext`. Its `IsBulleted` and `IsNumbered` properties indicate the type of list at the selection. The context is built from the last state reported by the editor, so it can lag slightly behind the selection.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SelectionContext context = await documentEditor.GetSelectionContextAsync();
bool isBulleted = context.IsBulleted;
bool isNumbered = context.IsNumbered;

{% endhighlight %}
{% endtabs %}


## Continue or restart numbering

Use the `ContinueNumberingAsync` method to continue the numbering of the previous list in the numbered list at the selection. Use the `RestartNumberingAsync` method to restart the numbering from the beginning.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.ContinueNumberingAsync();
await documentEditor.RestartNumberingAsync();

{% endhighlight %}
{% endtabs %}
