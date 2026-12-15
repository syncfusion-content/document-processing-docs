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

Use the `InsertTableAsync` method to insert a table with the specified number of rows and columns at the cursor position.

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

![Insert table](images\insert-table.png)

## Select a table region

Use the `SelectTableRegionAsync` method to select the cell, row, column, or the whole table that contains the cursor. The `TableSelectionRegion` enum supports the following values:

* `Cell` – Selects the cell that contains the cursor.
* `Row` – Selects the row that contains the cursor.
* `Column` – Selects the column that contains the cursor.
* `Table` – Selects the whole table.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Select Table Row" Grid.Row="1" Clicked="OnSelectTableRowClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnSelectTableRowClicked(object? sender, EventArgs e)
{
    await documentEditor.SelectTableRegionAsync(TableSelectionRegion.Row);
}

{% endhighlight %}
{% endtabs %}

![Select row](images\select-row.png)

## Insert rows and columns

Use the `InsertTableRowOrColumnAsync` method to add a row or column next to the current cell. The `TableInsertionPosition` enum supports the following values:

* `RowAbove` – Inserts a row above the current row.
* `RowBelow` – Inserts a row below the current row.
* `ColumnLeft` – Inserts a column to the left of the current column.
* `ColumnRight` – Inserts a column to the right of the current column.

## Insert table row

Use the `InsertTableRowOrColumnAsync` method with `TableInsertionPosition.RowBelow` to insert a new row below the currently selected table row.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Table Row" Grid.Row="1" Clicked="OnInsertTableRowClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertTableRowClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertTableRowOrColumnAsync(TableInsertionPosition.RowBelow);
}

{% endhighlight %}
{% endtabs %}

![Insert Table Row](images\insert-table-row.png)

## Insert table column

Use the `InsertTableRowOrColumnAsync` method with `TableInsertionPosition.ColumnRight` to insert a new column to the right of the currently selected table column.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Table Column" Grid.Row="1" Clicked="OnInsertTableColumnClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertTableColumnClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertTableRowOrColumnAsync(TableInsertionPosition.ColumnRight);
}

{% endhighlight %}
{% endtabs %}

![Insert Table Column](images\insert-table-column.png)

## Delete a table, row, or column

Use the `DeleteTablePartAsync` method to delete the current row, the current column, or the whole table. The `TablePart` enum supports the values `Row`, `Column`, and `Table`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Delete Table Column" Grid.Row="1" Clicked="OnDeleteTableColumnClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnDeleteTableColumnClicked(object? sender, EventArgs e)
{
    await documentEditor.DeleteTablePartAsync(TablePart.Column);
}

{% endhighlight %}
{% endtabs %}

## Merge cells

Use the `CanMergeTableCellsAsync` method to check whether the selected cells can be merged, and the `MergeTableCellsAsync` method to merge them. `CanMergeTableCellsAsync` returns `true` when the selection can be merged.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Merge Table Cells" Grid.Row="1" Clicked="OnMergeTableCellsClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnMergeTableCellsClicked(object? sender, EventArgs e)
{
    if (await documentEditor.CanMergeTableCellsAsync())
    {
        await documentEditor.MergeTableCellsAsync();
    }
}

{% endhighlight %}
{% endtabs %}

![Merge cells](images\merge-cells.png)

## Auto-fit a table

Use the `AutoFitTableAsync` method to change how the current table is sized. The `TableAutoFitType` enum supports the following values:

* `FitToContents` – Fits the table to its contents.
* `FitToWindow` – Fits the table to the page width.
* `FixedColumnWidth` – Uses fixed column widths.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="AutoFit Table" Grid.Row="1" Clicked="OnAutoFitTableClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnAutoFitTableClicked(object? sender, EventArgs e)
{
    await documentEditor.AutoFitTableAsync(TableAutoFitType.FitToWindow);
}

{% endhighlight %}
{% endtabs %}

## Vertical alignment of table cells

Use the `SetTableCellVerticalAlignmentAsync` method to align the content of the selected cells. The `TableCellVerticalAlignment` enum supports `Top`, `Middle`, and `Bottom`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Set Cell Vertical Alignment" Grid.Row="1" Clicked="OnSetCellVerticalAlignmentClicked" />
</Grid>

{% endhighlight %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnSetCellVerticalAlignmentClicked(object? sender, EventArgs e)
{
    await documentEditor.SetTableCellVerticalAlignmentAsync(TableCellVerticalAlignment.Middle);
}

{% endhighlight %}
{% endtabs %}
