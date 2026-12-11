---
layout: post
title: Delete a Worksheet in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to delete a worksheet from the sheet tab menu of the Syncfusion .NET MAUI Spreadsheet, and how to delete one from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Delete a worksheet in .NET MAUI Spreadsheet

Users delete a worksheet from the menu of its sheet tab. The ribbon does not contain a command for deleting worksheets.

## Delete a worksheet from the sheet tab menu

1. Open the menu of the sheet tab that you want to delete. On desktop, right-click the tab.

   ![Sheet tab menu with the Delete command](../images/MAUI_Spreadsheet_DeleteContextMenu.png)

2. Select **Delete**.
3. A confirmation dialog appears with this message: "You can't undo deleting sheets, and you might be removing some data. If you don't need it, click OK to delete." Select **OK** to delete the worksheet, or cancel the dialog to keep it.

   ![Confirmation dialog for deleting a worksheet](../images/MAUI_Spreadsheet_DeleteConfirmDialog.png)

4. The worksheet and its tab are removed from the workbook.

The sheet tab menu is part of the sheet tab bar. The repository does not describe how to open this menu with touch on Android and iOS, so that gesture could not be verified.

## Limitations

* A workbook must keep at least one visible worksheet. When only one visible worksheet remains, the **Delete** and **Hide** commands in the menu are disabled. If a delete is attempted anyway, a dialog shows "A Workbook must contain at least one visible worksheet."
* The **Delete** command is disabled when the workbook does not allow deleting sheets, and when the workbook is protected.
* A delete cannot be undone.

## Delete a worksheet from code

The Spreadsheet offers two methods. Each returns a `Task<SpreadsheetOperationResult>`.

| Method | Description |
| --- | --- |
| `RemoveSheetAsync(string sheetName, CancellationToken cancellationToken = default)` | Removes a sheet by name. The name is trimmed and compared without regard to case. |
| `DeleteWorksheetAsync(string id, CancellationToken cancellationToken = default)` | Deletes a sheet by its stable identifier. |

`RemoveSheetAsync` throws an `ArgumentException` when the name is empty or white space. It returns `WorksheetNotFound` when no sheet has that name, and `AmbiguousWorksheetName` when several sheets match. Call `InitializeAsync` first, because the methods return the `NotInitialized` result code before the control is ready.

The following sample removes the worksheet named `Summary`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetWorksheetSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Remove Summary sheet" Clicked="RemoveSheet_Clicked" />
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

    private async void RemoveSheet_Clicked(object? sender, EventArgs e)
    {
        SpreadsheetOperationResult initialized = await Spreadsheet.InitializeAsync();
        if (!initialized.Succeeded)
        {
            await DisplayAlert("Not ready", $"{initialized.Code}: {initialized.Message}", "OK");
            return;
        }

        SpreadsheetOperationResult result = await Spreadsheet.RemoveSheetAsync("Summary");
        if (!result.Succeeded)
        {
            await DisplayAlert("Delete failed", $"{result.Code}: {result.Message}", "OK");
        }
    }
}

{% endhighlight %}
{% endtabs %}

To react when a worksheet is removed, handle the `WorksheetRemoved` event.

## See also

* [Add a worksheet](./add-sheet)
* [Rename a worksheet](./rename-sheet)
* [Sheet visibility](./sheet-visibility)
