---
layout: post
title: Freeze Rows in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to freeze and unfreeze worksheet rows from the View tab of the Syncfusion .NET MAUI Spreadsheet ribbon, and how to set frozen rows from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Freeze rows in .NET MAUI Spreadsheet

Freeze Rows keeps the rows above the selected cell visible while the user scrolls down the worksheet. The command only changes the rows. Columns that are already frozen stay frozen.

## Freeze rows using the ribbon

1. Select any cell in the row below the last row that should remain visible. For example, select **A3** to freeze rows 1 and 2.
2. Select the **View** tab in the ribbon.
3. In the **Freeze** group, select **Freeze Rows**. The ScreenTip reads "Freeze the rows above the selected cell."

   ![Freeze Rows command in the Freeze group of the View tab](../images/MAUI_Spreadsheet_FreezeRowCommand.png)

4. Scroll down the worksheet. The frozen rows stay at the top.

   Verify the result as shown in the following image.

   ![Worksheet with frozen rows while scrolling](../images/MAUI_Spreadsheet_FreezeRowResult.png)

## Unfreeze rows using the ribbon

After you freeze rows, the command caption changes to **Unfreeze Rows**. The ScreenTip reads "Unfreeze the frozen rows."

1. Select the **View** tab.
2. Select **Unfreeze Rows**.
3. The rows scroll with the worksheet again. Any frozen columns stay frozen.

## Expected behavior

* The frozen rows are the rows above the active cell. The row of the active cell is not frozen.
* The command acts on the active worksheet only.
* Freeze Rows and Freeze Columns work independently. Freezing rows does not remove frozen columns, and unfreezing rows does not remove frozen columns.
* If you select a cell in row 1, no row is above it, so no row is frozen.
* The command is disabled until the Spreadsheet has finished loading, while it is busy, and when no cell is selected.

For restrictions, see [Freeze pane limitations](./limitations).

## Freeze rows from code

Set the `FrozenRows` property of `SfSpreadsheet` to the number of rows to freeze. The value `0` removes the frozen rows. The property does not change `FrozenColumns`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetFreezeRowsSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Freeze top 3 rows" Clicked="FreezeRows_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

namespace SpreadsheetFreezeRowsSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void FreezeRows_Clicked(object? sender, EventArgs e)
    {
        Spreadsheet.FrozenRows = 3;
    }
}

{% endhighlight %}
{% endtabs %}

## See also

* [Freeze panes](./freeze-panes)
* [Freeze columns](./freeze-columns)
* [Freeze pane limitations](./limitations)
