---
layout: post
title: Freeze Columns in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to freeze and unfreeze worksheet columns from the View tab of the Syncfusion .NET MAUI Spreadsheet ribbon, and how to set frozen columns from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Freeze columns in .NET MAUI Spreadsheet

Freeze Columns keeps the columns to the left of the selected cell visible while the user scrolls across the worksheet. The command only changes the columns. Rows that are already frozen stay frozen.

## Freeze columns using the ribbon

1. Select any cell in the column to the right of the last column that should remain visible. For example, select **C1** to freeze columns A and B.
2. Select the **View** tab in the ribbon.
3. In the **Freeze** group, select **Freeze Columns**. The ScreenTip reads "Freeze the columns to the left of the selected cell."

   ![Freeze Columns command in the Freeze group of the View tab](../images/MAUI_SpreadSheet_FreezePaneViewTab.png)

4. Scroll to the right. The frozen columns stay at the left edge.

   Verify the result as shown in the following image.

   ![Worksheet with frozen columns while scrolling](../images/MAUI_Spreadsheet_FreezeColumnResult.png)

## Unfreeze columns using the ribbon

After you freeze columns, the command caption changes to **Unfreeze Columns**. The ScreenTip reads "Unfreeze the frozen columns."

1. Select the **View** tab.
2. Select **Unfreeze Columns**.
3. The columns scroll with the worksheet again. Any frozen rows stay frozen.

## Expected behavior

* The frozen columns are the columns to the left of the active cell. The column of the active cell is not frozen.
* The command acts on the active worksheet only.
* Freeze Columns and Freeze Rows work independently. Freezing columns does not remove frozen rows, and unfreezing columns does not remove frozen rows.
* If you select a cell in column A, no column is to its left, so no column is frozen.
* The command is disabled until the Spreadsheet has finished loading, while it is busy, and when no cell is selected.

For restrictions, see [Freeze pane limitations](./limitations).

## Freeze columns from code

Set the `FrozenColumns` property of `SfSpreadsheet` to the number of columns to freeze. The value `0` removes the frozen columns. The property does not change `FrozenRows`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetFreezeColumnsSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Freeze first 2 columns" Clicked="FreezeColumns_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

namespace SpreadsheetFreezeColumnsSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void FreezeColumns_Clicked(object? sender, EventArgs e)
    {
        Spreadsheet.FrozenColumns = 2;
    }
}

{% endhighlight %}
{% endtabs %}

## See also

* [Freeze panes](./freeze-panes)
* [Freeze rows](./freeze-rows)
* [Freeze pane limitations](./limitations)
