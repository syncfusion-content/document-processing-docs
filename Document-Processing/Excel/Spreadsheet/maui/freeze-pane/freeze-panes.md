---
layout: post
title: Freeze Panes in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to freeze and unfreeze rows and columns together from the View tab of the Syncfusion .NET MAUI Spreadsheet ribbon, and how to set frozen panes from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Freeze panes in .NET MAUI Spreadsheet

Freeze Panes keeps the rows above the selected cell and the columns to the left of the selected cell visible while the user scrolls the rest of the worksheet. The command is in the **Freeze** group of the **View** tab.

## Freeze panes using the ribbon

1. Select the cell that sits below the rows and to the right of the columns that you want to keep visible. For example, select **B3** to freeze rows 1 and 2 and column A.
2. Select the **View** tab in the ribbon.

   ![View tab of the ribbon with the Freeze group](../images/MAUI_Spreadsheet_FreezePaneViewTab.png)

3. In the **Freeze** group, select **Freeze Panes**. The ScreenTip reads "Freeze the rows above and the columns to the left of the selected cell."

   ![Freeze Panes command in the Freeze group](../images/MAUI_Spreadsheet_FreezePaneCommand.png)

4. Scroll the worksheet. The frozen rows and columns stay in place, and the other cells scroll.

   Verify the result as shown in the following image.

   ![Worksheet with frozen rows and columns while scrolling](../images/MAUI_Spreadsheet_FreezePaneResult.png)

## Unfreeze panes using the ribbon

After you freeze panes, the command caption changes to **Unfreeze Panes**. The ScreenTip reads "Unfreeze all frozen rows and columns."

1. Select the **View** tab.
2. Select **Unfreeze Panes**.
3. The frozen rows and columns scroll with the rest of the worksheet. The caption returns to **Freeze Panes**.

   ![Worksheet after the panes are unfrozen](../images/MAUI_Spreadsheet_FreezePaneViewTab.png)

**Unfreeze Panes** clears both the frozen rows and the frozen columns, even when you froze them with **Freeze Rows** or **Freeze Columns**.

## Expected behavior

* The command acts on the active worksheet only.
* The freeze position comes from the active cell when you select the command, not from the cell you selected earlier.
* The command is disabled until the Spreadsheet has finished loading, and while it is busy. It is also disabled when no cell is selected. The ScreenTip of the disabled command explains the reason: "Select a cell to set the freeze position."
* The caption shows **Unfreeze Panes** whenever any row or column is frozen.

For restrictions, see [Freeze pane limitations](./limitations).

## Freeze panes from code

The `FrozenRows` and `FrozenColumns` properties of `SfSpreadsheet` are two-way bindable properties of type `int`. Both default to `0`. A negative value throws an `ArgumentException`. A value that you set before the control is initialized is applied after initialization.

The following sample freezes the first two rows and the first column when the page opens. The button removes the frozen panes.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetFreezeSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Unfreeze panes" Clicked="Unfreeze_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" FrozenRows="2" FrozenColumns="1" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

namespace SpreadsheetFreezeSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void Unfreeze_Clicked(object? sender, EventArgs e)
    {
        Spreadsheet.FrozenRows = 0;
        Spreadsheet.FrozenColumns = 0;
    }
}

{% endhighlight %}
{% endtabs %}

If the Spreadsheet cannot apply a value, the property returns to the last value that the Spreadsheet confirmed, and the `OperationFailed` event is raised.

## See also

* [Freeze rows](./freeze-rows)
* [Freeze columns](./freeze-columns)
* [Freeze pane limitations](./limitations)
* [Show or hide headers](../worksheet/show-hide-headers)
