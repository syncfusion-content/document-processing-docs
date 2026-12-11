---
layout: post
title: Add a Worksheet in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to add a new worksheet from the sheet tab bar of the Syncfusion .NET MAUI Spreadsheet, and how to add one from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Add a worksheet in .NET MAUI Spreadsheet

A workbook in the [.NET MAUI Spreadsheet](https://www.syncfusion.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) can contain several worksheets. Users add a worksheet from the sheet tab bar at the bottom of the control. The ribbon does not contain a command for adding worksheets.

## Add a worksheet with the Add Sheet button

1. Look at the sheet tab bar at the bottom of the Spreadsheet. It shows one tab for each visible worksheet.

2. Select the **+** button (**Add Sheet**) at the left of the tab bar.

   ![Add Sheet button in the sheet tab bar](../images/MAUI_Spreadsheet_AddSheet.png)

3. A new blank worksheet is inserted directly after the active worksheet, and it becomes the active sheet.

   ![New worksheet inserted after the active worksheet](../images/MAUI_Spreadsheet_EmptySheet.png)

The Add Sheet button is disabled when the workbook does not allow inserting sheets, and while a password-protected workbook is being opened.

## Insert a worksheet from the sheet tab menu

1. Open the menu of a sheet tab. On desktop, right-click the tab.
2. Select **Insert**.

The menu is part of the sheet tab bar. The repository does not describe how to open this menu with touch on Android and iOS, so that gesture could not be verified.

N> The names of new worksheets and their position come from the Spreadsheet engine that the control hosts. The repository does not document the default name, so it is not listed here.

## Add a worksheet from code

Use `AddSheetAsync` or `AddWorksheetAsync`. Each returns a `Task<SpreadsheetOperationResult>`.

| Method | Description |
| --- | --- |
| `AddSheetAsync(CancellationToken cancellationToken = default)` | Adds a sheet with the default name and position. |
| `AddSheetAsync(string name, int index, CancellationToken cancellationToken = default)` | Adds a named sheet at a zero-based position. |
| `AddWorksheetAsync(string name, int? index = null, CancellationToken cancellationToken = default)` | Adds a named sheet at a zero-based position, or at the end when `index` is `null`. |

`AddWorksheetAsync` throws an `ArgumentException` when `name` is empty or white space. It throws an `ArgumentOutOfRangeException` when `index` is negative or larger than the number of sheets. Call `InitializeAsync` first, because the methods return the `NotInitialized` result code before the control is ready.

The following sample adds a worksheet named `Summary` at the end of the workbook when the user selects a button.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetWorksheetSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Add Summary sheet" Clicked="AddSheet_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.Spreadsheet;

namespace SpreadsheetWorksheetSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private async void AddSheet_Clicked(object? sender, EventArgs e)
    {
        SpreadsheetOperationResult initialized = await Spreadsheet.InitializeAsync();
        if (!initialized.Succeeded)
        {
            await DisplayAlert("Not ready", $"{initialized.Code}: {initialized.Message}", "OK");
            return;
        }

        SpreadsheetOperationResult result = await Spreadsheet.AddWorksheetAsync("Summary");
        if (!result.Succeeded)
        {
            await DisplayAlert("Add failed", $"{result.Code}: {result.Message}", "OK");
        }
    }
}

{% endhighlight %}
{% endtabs %}

To react when a worksheet is added by the user or by code, handle the `WorksheetAdded` event. Its arguments expose the worksheet through the `Worksheet` property, which has the `Id`, `Name`, and `Visible` members.

## See also

* [Delete a worksheet](./delete-sheet)
* [Rename a worksheet](./rename-sheet)
* [Sheet visibility](./sheet-visibility)
* [Getting started](../getting-started)
