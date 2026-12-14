---
layout: post
title: Selection in .NET MAUI Document Editor | Syncfusion®
description: Learn how to select, read, and delete content, and retrieve selection details in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Selection in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) supports selecting content in a document programmatically. You can select the whole document, select the content of a bookmark or a table region, read the selected text, query the formatting and context at the selection, and delete the selected content.

N> The selection methods are asynchronous. Call them after the `EditorReady` event is raised. Selecting a table region requires the cursor to be inside a table.

## Select all content

Use the `SelectAllAsync` method to select the entire document.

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

Use the `GetSelectedTextAsync` method to get the text of the current selection. The method returns an empty string when nothing is selected.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

string selectedText = await documentEditor.GetSelectedTextAsync();

{% endhighlight %}
{% endtabs %}

## Select a bookmark

Use the `SelectBookmarkAsync` method to select the content of a bookmark by its name. Use the `GetBookmarksAsync` method to get the names of the bookmarks in the document.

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

Use the `SelectTableRegionAsync` method to select the cell, row, column, or the whole table that contains the cursor. The `TableSelectionRegion` enum supports the following values:

* `Cell` – Selects the cell that contains the cursor.
* `Row` – Selects the row that contains the cursor.
* `Column` – Selects the column that contains the cursor.
* `Table` – Selects the whole table.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.SelectTableRegionAsync(TableSelectionRegion.Row);

{% endhighlight %}
{% endtabs %}

## Delete the selection

Use the `DeleteSelectionAsync` method to remove the selected content from the document.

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

Use the `GetSelectionFormatAsync` method to get the character and paragraph formatting of the selection. The method returns a `SelectionFormat` object with the `Character` and `Paragraph` properties. A property whose value is `null` means the formatting is mixed or not set in the selection.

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

Use the `GetSelectionContextAsync` method to get a `SelectionContext` object that describes the selection. It includes the selected text, font details, style name, and table, image, and list information.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

SelectionContext context = await documentEditor.GetSelectionContextAsync();

string text = context.SelectedText;
string style = context.StyleName;
bool inTable = context.IsInTable;

{% endhighlight %}
{% endtabs %}


- |-
      {
          "@context": "https://schema.org",
          "@graph": [
              {
                  "@type": "ImageObject",
                  "url": "https://ftinternal.syncfusion.com/featuretour/maui/images/docx-editor/maui-documenteditor-banner.webp",
                  "contentUrl": "https://ftinternal.syncfusion.com/featuretour/maui/images/docx-editor/maui-documenteditor-banner.webp",
                  "name": "Syncfusion .NET MAUI Document Editor banner image",
                  "encodingFormat": "image/webp", 
                  "width": 3840,
                  "height": 800,
                  "inLanguage": "en",
                  "license": "https://www.syncfusion.com/copyright",
                  "acquireLicensePage": "https://www.syncfusion.com/company/contact-us",
                  "creditText": "Syncfusion Inc.",
                  "creator": { "@type": "Organization", "name": "Syncfusion" },
                  "copyrightNotice": "© Syncfusion Inc. All Rights Reserved",
                  "representativeOfPage": true
              }
          ]
      }