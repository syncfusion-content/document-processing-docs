---
layout: post
title: Rename a Worksheet in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to rename a worksheet tab in the Syncfusion .NET MAUI Spreadsheet, and how to rename one from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Rename a worksheet in .NET MAUI Spreadsheet

Users rename a worksheet by editing the text of its sheet tab. The ribbon does not contain a command for renaming worksheets.

## Rename a worksheet from the sheet tab

1. Select the tab of the worksheet that you want to rename so that it becomes the active sheet.
2. Double-click the active tab, or open the tab menu and select **Rename**. On desktop, right-click the tab to open the menu.

   ![Sheet tab menu with the Rename command](../images/MAUI_Spreadsheet_Rename.png)

3. The tab text becomes an editable box. Type the new name.

   ![Sheet tab in edit mode with the new name](../images/MAUI_Spreadsheet_RenameSheet.png)

4. Press **Enter**, or select outside the tab, to apply the name. The tab shows the new name.

The sheet tab menu is part of the sheet tab bar. The repository does not describe how to open this menu with touch on Android and iOS, so that gesture could not be verified.

## Name rules

The Spreadsheet shows an alert and keeps the old name in these cases.

| Case | Message |
| --- | --- |
| The name is empty. | "Sheet name cannot be empty." |
| Another sheet already uses the name. | "Sheet name already exists. Please enter another name." |

Other name rules, such as the maximum length or invalid characters, could not be verified from the repository.

## Rename a worksheet from code

Use `RenameWorksheetAsync`, which identifies the worksheet by its stable identifier.

```csharp
public Task<SpreadsheetOperationResult> RenameWorksheetAsync(
    string id,
    string name,
    CancellationToken cancellationToken = default)
```

The method throws an `ArgumentException` when `name` is empty or white space. Get the identifier from `GetWorkbookSnapshotAsync`, which returns the `Id`, `Name`, and `Visible` values of every worksheet. Call `InitializeAsync` first, because the methods return the `NotInitialized` result code before the control is ready.

The following sample renames the worksheet named `Sheet1` to `Sales`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetWorksheetSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Rename Sheet1 to Sales" Clicked="RenameSheet_Clicked" />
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

    private async void RenameSheet_Clicked(object? sender, EventArgs e)
    {
        SpreadsheetOperationResult initialized = await Spreadsheet.InitializeAsync();
        if (!initialized.Succeeded)
        {
            await DisplayAlert("Not ready", $"{initialized.Code}: {initialized.Message}", "OK");
            return;
        }

        SpreadsheetOperationResult<SpreadsheetWorkbookSnapshot> snapshot = await Spreadsheet.GetWorkbookSnapshotAsync();
        SpreadsheetWorksheetInfo? sheet = snapshot.Value?.Sheets.FirstOrDefault(s => s.Name == "Sheet1");
        if (sheet is null)
        {
            await DisplayAlert("Not found", "The workbook has no worksheet named Sheet1.", "OK");
            return;
        }

        SpreadsheetOperationResult result = await Spreadsheet.RenameWorksheetAsync(sheet.Id, "Sales");
        if (!result.Succeeded)
        {
            await DisplayAlert("Rename failed", $"{result.Code}: {result.Message}", "OK");
        }
    }
}

{% endhighlight %}
{% endtabs %}

To react when a worksheet is renamed by the user or by code, handle the `WorksheetRenamed` event.

## See also

* [Add a worksheet](./add-sheet)
* [Delete a worksheet](./delete-sheet)
* [Sheet visibility](./sheet-visibility)
