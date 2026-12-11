---
layout: post
title: Show or Hide Grid Lines in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to show or hide worksheet grid lines from the View tab of the Syncfusion .NET MAUI Spreadsheet ribbon, and how to control them from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Show or hide grid lines in .NET MAUI Spreadsheet

Grid lines are the lines between the cells of a worksheet. Users hide or show them from the **View** tab of the ribbon.

## Hide the grid lines

1. Select the **View** tab in the ribbon. The **Show** group contains the **Hide Headers** and **Hide Gridlines** commands.

   ![View tab of the ribbon with the Show group](../images/MAUI_Spreadsheet_GridLinesViewTab.png)

2. Select **Hide Gridlines**. The ScreenTip reads "Hide the gridlines between cells."

   ![Hide Gridlines command in the Show group](../images/MAUI_Spreadsheet_GridLinesHideCommand.png)

3. The lines between the cells disappear. The command caption changes to **Show Gridlines**.

   ![Worksheet with the grid lines hidden](../images/MAUI_Spreadsheet_GridLinesHidden.png)

## Show the grid lines again

1. Stay on the **View** tab.
2. Select **Show Gridlines**. The ScreenTip reads "Show the gridlines between cells."
3. The grid lines return, and the caption changes back to **Hide Gridlines**.

   ![Worksheet with the grid lines visible](../images/MAUI_Spreadsheet_GridLinesViewTab.png)

## Notes

* The command is a plain button, not a toggle. The caption shows the action that the next click performs.
* The caption and state always follow the state that the Spreadsheet reports.
* The command is disabled until the Spreadsheet has finished loading. Its ScreenTip explains why.
* The repository does not state whether the setting applies to the active worksheet only or to every worksheet, so this behavior could not be verified.

## Show or hide grid lines from code

The `ShowGridlines` property of `SfSpreadsheet` is a two-way bindable property. Its default value is `true`. Setting it to `false` hides the grid lines, and setting it to `true` shows them. A value that you set before the control is initialized is applied after initialization.

The following sample hides the grid lines when the page opens, and lets the user switch them with a button.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetViewSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Toggle grid lines" Clicked="ToggleGridlines_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" ShowGridlines="False" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

namespace SpreadsheetViewSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void ToggleGridlines_Clicked(object? sender, EventArgs e)
    {
        Spreadsheet.ShowGridlines = !Spreadsheet.ShowGridlines;
    }
}

{% endhighlight %}
{% endtabs %}

If the Spreadsheet cannot apply the value, the property returns to the last value that the Spreadsheet confirmed, and the `OperationFailed` event is raised.

## See also

* [Show or hide headers](./show-hide-headers)
* [Sheet visibility](./sheet-visibility)
* [Getting started](../getting-started)
