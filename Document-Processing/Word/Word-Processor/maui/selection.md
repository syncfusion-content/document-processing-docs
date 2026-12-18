---
layout: post
title: Selection in .NET MAUI DOCX Editor | Syncfusion®
description: Learn how to select, read, and delete content, and retrieve selection details in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Selection in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) supports selecting content in a document programmatically. You can select the whole document, select the content of a bookmark or a table region, read the selected text, query the formatting and context at the selection, and delete the selected content.

N> The selection methods are asynchronous. Call them after the [EditorReady](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EditorReady) event is raised. Selecting a table region requires the cursor to be inside a table.

## Select all content

Use the [SelectAllAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SelectAllAsync) method to select the entire document.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Select All" Grid.Row="1" Clicked="OnSelectAllClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnSelectAllClicked(object? sender, EventArgs e)
{
    await documentEditor.SelectAllAsync();
}

{% endhighlight %}
{% endtabs %}

![Select All](images\select-all.png)

## Get the selected text

Use the [GetSelectedTextAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetSelectedTextAsync) method to get the text of the current selection. The method returns an empty string when nothing is selected.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

string selectedText = await documentEditor.GetSelectedTextAsync();

{% endhighlight %}
{% endtabs %}

## Select a bookmark

Use the [SelectBookmarkAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SelectBookmarkAsync_System_String_) method to select the content of a bookmark by its name. Use the [GetBookmarksAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetBookmarksAsync) method to get the names of the bookmarks in the document.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

IReadOnlyList<string> bookmarks = await documentEditor.GetBookmarksAsync();

if (bookmarks.Count > 0)
{
    await documentEditor.SelectBookmarkAsync(bookmarks[0]);
}

{% endhighlight %}
{% endtabs %}

## Select a table region

Use the [SelectTableRegionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SelectTableRegionAsync_Syncfusion_Maui_DocumentEditor_TableSelectionRegion_) method to select the cell, row, column, or the whole table that contains the cursor. The [TableSelectionRegion](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html) enum supports the following values:

* [Cell](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html#Syncfusion_Maui_DocumentEditor_TableSelectionRegion_Cell) – Selects the cell that contains the cursor.
* [Row](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html#Syncfusion_Maui_DocumentEditor_TableSelectionRegion_Row) – Selects the row that contains the cursor.
* [Column](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html#Syncfusion_Maui_DocumentEditor_TableSelectionRegion_Column) – Selects the column that contains the cursor.
* [Table](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html#Syncfusion_Maui_DocumentEditor_TableSelectionRegion_Table) – Selects the whole table.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.SelectTableRegionAsync(TableSelectionRegion.Row);

{% endhighlight %}
{% endtabs %}

## Delete the selection

Use the [DeleteSelectionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DeleteSelectionAsync) method to remove the selected content from the document.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Delete Selection" Grid.Row="1" Clicked="OnDeleteSelectionClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnDeleteSelectionClicked(object? sender, EventArgs e)
{
    await documentEditor.DeleteSelectionAsync();
}

{% endhighlight %}
{% endtabs %}

## Get the selection format

Use the [GetSelectionFormatAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetSelectionFormatAsync) method to get the character and paragraph formatting of the selection. The method returns a [SelectionFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionFormat.html) object with the [`Character`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionFormat.html#Syncfusion_Maui_DocumentEditor_SelectionFormat_Character) and [`Paragraph`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionFormat.html#Syncfusion_Maui_DocumentEditor_SelectionFormat_Paragraph) properties. A property whose value is `null` means the formatting is mixed or not set in the selection.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SelectionFormat format = await documentEditor.GetSelectionFormatAsync();

bool? isBold = format.Character.Bold;
double? fontSize = format.Character.FontSize;
ParagraphAlignment? alignment = format.Paragraph.Alignment;

{% endhighlight %}
{% endtabs %}

## Get the selection context

Use the [GetSelectionContextAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_GetSelectionContextAsync) method to get a [SelectionContext](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SelectionContext.html) object that describes the selection. It includes the selected text, font details, style name, and table, image, and list information.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SelectionContext context = await documentEditor.GetSelectionContextAsync();

string text = context.SelectedText;
string style = context.StyleName;
bool inTable = context.IsInTable;

{% endhighlight %}
{% endtabs %}

## Insert bookmark

Use the [InsertBookmarkAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertBookmarkAsync_System_String_) method to insert a bookmark with the specified name at the current selection.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Bookmark" Grid.Row="1" Clicked="OnInsertBookmarkClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertBookmarkClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertBookmarkAsync("Summary");
}

{% endhighlight %}
{% endtabs %}

## Delete bookmark

Use the [DeleteBookmarkAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DeleteBookmarkAsync_System_String_) method to delete an existing bookmark by its name.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Delete Bookmark" Grid.Row="1" Clicked="OnDeleteBookmarkClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnDeleteBookmarkClicked(object? sender, EventArgs e)
{
    await documentEditor.DeleteBookmarkAsync("Summary");
}

{% endhighlight %}
{% endtabs %}
