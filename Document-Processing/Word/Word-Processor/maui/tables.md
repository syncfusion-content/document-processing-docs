---
layout: post
title: Tables in .NET MAUI Document Editor | Syncfusion®
description: Learn about inserting and editing tables, rows, columns, and cells in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Tables in .NET MAUI Document Editor

The [`.NET MAUI Document Editor`](https://www.syncfusion.com/maui-controls) supports inserting tables and editing their structure from code. The editor exposes methods to insert a table, select a part of it, add or delete rows and columns, merge cells, align cell content, and fit the table to its contents or to the page.

N> The table methods run asynchronously in the editor, so call them after the `EditorReady` event is raised. Methods that change an existing table (select, insert row or column, delete, merge, align, and auto-fit) require the cursor to be inside a table.

## Insert a table

Use the `InsertTableAsync` method to insert a table with the specified number of rows and columns at the cursor position. The method throws an `ArgumentOutOfRangeException` if `rows` or `columns` is less than 1.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Table" Grid.Row="1" Clicked="OnInsertTableClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertTableClicked(object? sender, EventArgs e)
{
    // Inserts a table with 3 rows and 4 columns at the cursor.
    await documentEditor.InsertTableAsync(3, 4);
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

## Insert rows and columns

Use the `InsertTableRowOrColumnAsync` method to add a row or column next to the current cell. The `TableInsertionPosition` enum supports the following values:

* `RowAbove` – Inserts a row above the current row.
* `RowBelow` – Inserts a row below the current row.
* `ColumnLeft` – Inserts a column to the left of the current column.
* `ColumnRight` – Inserts a column to the right of the current column.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.InsertTableRowOrColumnAsync(TableInsertionPosition.RowBelow);
await documentEditor.InsertTableRowOrColumnAsync(TableInsertionPosition.ColumnRight);

{% endhighlight %}
{% endtabs %}

## Delete a table, row, or column

Use the `DeleteTablePartAsync` method to delete the current row, the current column, or the whole table. The `TablePart` enum supports the values `Row`, `Column`, and `Table`.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.DeleteTablePartAsync(TablePart.Column);

{% endhighlight %}
{% endtabs %}

## Merge cells

Use the `CanMergeTableCellsAsync` method to check whether the selected cells can be merged, and the `MergeTableCellsAsync` method to merge them. `CanMergeTableCellsAsync` returns `true` when the selection can be merged.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

if (await documentEditor.CanMergeTableCellsAsync())
{
    await documentEditor.MergeTableCellsAsync();
}

{% endhighlight %}
{% endtabs %}

## Auto-fit a table

Use the `AutoFitTableAsync` method to change how the current table is sized. The `TableAutoFitType` enum supports the following values:

* `FitToContents` – Fits the table to its contents.
* `FitToWindow` – Fits the table to the page width.
* `FixedColumnWidth` – Uses fixed column widths.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.AutoFitTableAsync(TableAutoFitType.FitToWindow);

{% endhighlight %}
{% endtabs %}
