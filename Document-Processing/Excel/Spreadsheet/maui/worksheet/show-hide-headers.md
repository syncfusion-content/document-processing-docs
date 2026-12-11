---
layout: post
title: Show or Hide Headers in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to show or hide the row and column headers from the View tab of the Syncfusion .NET MAUI Spreadsheet ribbon, and how to control them from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Show or hide headers in .NET MAUI Spreadsheet

The row headers (1, 2, 3, ...) and column headers (A, B, C, ...) frame the cells of a worksheet. Users hide or show them from the **View** tab of the ribbon.

## Hide the row and column headers

1. Select the **View** tab in the ribbon. The **Show** group contains the **Hide Headers** and **Hide Gridlines** commands.

   ![View tab of the ribbon with the Show group](../images/MAUI_Spreadsheet_GridLinesViewTab.png)

2. Select **Hide Headers**. The ScreenTip reads "Hide the row and column headers."

   ![Hide Headers command in the Show group](../images/MAUI_Spreadsheet_HideHeaderCommand.png)

3. The row and column headers disappear from the worksheet. The command caption changes to **Show Headers**.

   ![Worksheet with the row and column headers hidden](../images/MAUI_Spreadsheet_HeaderHidden.png)

## Show the row and column headers again

1. Stay on the **View** tab.
2. Select **Show Headers**. The ScreenTip reads "Show the row and column headers."
3. The headers return, and the caption changes back to **Hide Headers**.

   ![Worksheet with the row and column headers visible](../images/MAUI_Spreadsheet_GridLinesViewTab.png)

## Notes

* The command is a plain button, not a toggle. The caption shows the action that the next click performs.
* The caption and state always follow the state that the Spreadsheet reports. The ribbon does not change the caption before the Spreadsheet confirms the change.
* The command is disabled until the Spreadsheet has finished loading. Its ScreenTip explains why.
* The setting belongs to the worksheet view. The repository does not state whether the setting applies to the active worksheet only or to every worksheet, so this behavior could not be verified.

## Show or hide headers from code

The `ShowHeaders` property of `SfSpreadsheet` is a two-way bindable property. Its default value is `true`. Setting it to `false` hides the headers, and setting it to `true` shows them. A value that you set before the control is initialized is applied after initialization.

The following sample hides the headers when the page opens, and lets the user switch them with a button.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetViewSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Toggle headers" Clicked="ToggleHeaders_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" ShowHeaders="False" />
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

    private void ToggleHeaders_Clicked(object? sender, EventArgs e)
    {
        Spreadsheet.ShowHeaders = !Spreadsheet.ShowHeaders;
    }
}

{% endhighlight %}
{% endtabs %}

## See also

* [Show or hide grid lines](./show-hide-gridlines)
* [Sheet visibility](./sheet-visibility)
* [Getting started](../getting-started)
