---
layout: post
title: Tables in .NET MAUI DOCX Editor | Syncfusion®
description: Learn about inserting and editing tables, rows, columns, and cells in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Tables in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) supports inserting tables and editing their structure from code. The editor exposes methods to insert a table, select a part of it, add or delete rows and columns, merge cells, align cell content, and fit the table to its contents or to the page.

N> The table methods run asynchronously in the editor, so call them after the [`EditorReady`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EditorReady) event is raised. Methods that change an existing table (select, insert row or column, delete, merge, align, and auto-fit) require the cursor to be inside a table.

## Insert a table

Use the [InsertTableAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertTableAsync_System_Int32_System_Int32_) method to insert a table with the specified number of rows and columns at the cursor position.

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

Use the [SelectTableRegionAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SelectTableRegionAsync_Syncfusion_Maui_DocumentEditor_TableSelectionRegion_) method to select the cell, row, column, or the whole table that contains the cursor. The [TableSelectionRegion](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html) enum supports the following values:

* [Cell](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html#Syncfusion_Maui_DocumentEditor_TableSelectionRegion_Cell) – Selects the cell that contains the cursor.
* [Row](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html#Syncfusion_Maui_DocumentEditor_TableSelectionRegion_Row) – Selects the row that contains the cursor.
* [Column](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html#Syncfusion_Maui_DocumentEditor_TableSelectionRegion_Column) – Selects the column that contains the cursor.
* [Table](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableSelectionRegion.html#Syncfusion_Maui_DocumentEditor_TableSelectionRegion_Table) – Selects the whole table.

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

Use the [InsertTableRowOrColumnAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertTableRowOrColumnAsync_Syncfusion_Maui_DocumentEditor_TableInsertionPosition_) method to add a row or column next to the current cell. The [TableInsertionPosition](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableInsertionPosition.html) enum supports the following values:

* [RowAbove](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableInsertionPosition.html#Syncfusion_Maui_DocumentEditor_TableInsertionPosition_RowAbove) – Inserts a row above the current row.
* [RowBelow](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableInsertionPosition.html#Syncfusion_Maui_DocumentEditor_TableInsertionPosition_RowBelow) – Inserts a row below the current row.
* [ColumnLeft](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableInsertionPosition.html#Syncfusion_Maui_DocumentEditor_TableInsertionPosition_ColumnLeft) – Inserts a column to the left of the current column.
* [ColumnRight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableInsertionPosition.html#Syncfusion_Maui_DocumentEditor_TableInsertionPosition_ColumnRight) – Inserts a column to the right of the current column.

## Insert table row

Use the [InsertTableRowOrColumnAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertTableRowOrColumnAsync_Syncfusion_Maui_DocumentEditor_TableInsertionPosition_) method with [TableInsertionPosition.RowBelow](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableInsertionPosition.html#Syncfusion_Maui_DocumentEditor_TableInsertionPosition_RowBelow) to insert a new row below the currently selected table row.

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

Use the [InsertTableRowOrColumnAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_InsertTableRowOrColumnAsync_Syncfusion_Maui_DocumentEditor_TableInsertionPosition_) method with [TableInsertionPosition.ColumnRight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableInsertionPosition.html#Syncfusion_Maui_DocumentEditor_TableInsertionPosition_ColumnRight) to insert a new column to the right of the currently selected table column.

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

Use the [DeleteTablePartAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_DeleteTablePartAsync_Syncfusion_Maui_DocumentEditor_TablePart_) method to delete the current row, the current column, or the whole table. The [TablePart](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TablePart.html) enum supports the values `Row`, `Column`, and `Table`.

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

Use the [CanMergeTableCellsAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CanMergeTableCellsAsync) method to check whether the selected cells can be merged, and the [`MergeTableCellsAsync`](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_MergeTableCellsAsync) method to merge them. `CanMergeTableCellsAsync` returns `true` when the selection can be merged.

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

Use the [AutoFitTableAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_AutoFitTableAsync_Syncfusion_Maui_DocumentEditor_TableAutoFitType_) method to change how the current table is sized. The [TableAutoFitType](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableAutoFitType.html) enum supports the following values:

* [FitToContents](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableAutoFitType.html#Syncfusion_Maui_DocumentEditor_TableAutoFitType_FitToContents) – Fits the table to its contents.
* [FitToWindow](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableAutoFitType.html#Syncfusion_Maui_DocumentEditor_TableAutoFitType_FitToWindow) – Fits the table to the page width.
* [FixedColumnWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableAutoFitType.html#Syncfusion_Maui_DocumentEditor_TableAutoFitType_FixedColumnWidth) – Uses fixed column widths.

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

Use the [SetTableCellVerticalAlignmentAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_SetTableCellVerticalAlignmentAsync_Syncfusion_Maui_DocumentEditor_TableCellVerticalAlignment_) method to align the content of the selected cells. The [TableCellVerticalAlignment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.TableCellVerticalAlignment.html) enum supports `Top`, `Middle`, and `Bottom`.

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