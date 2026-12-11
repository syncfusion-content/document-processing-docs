---
layout: post
title: Hide and Unhide Worksheets in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to hide and unhide worksheets from the sheet tab bar of the Syncfusion .NET MAUI Spreadsheet, and how to change worksheet visibility from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Sheet visibility in .NET MAUI Spreadsheet

A hidden worksheet stays in the workbook, but its tab is removed from the sheet tab bar. Users hide and unhide worksheets from the sheet tab bar. The ribbon does not contain a command for sheet visibility.

## Hide a worksheet

1. Open the menu of the sheet tab that you want to hide. On desktop, right-click the tab.

   ![Sheet tab menu with the Hide command](../images/MAUI_Spreadsheet_HideSheet.png)

2. Select **Hide**.
3. The tab disappears from the sheet tab bar, and the Spreadsheet shows another visible worksheet.

At least one worksheet must stay visible. When only one visible worksheet remains, the **Hide** command is disabled.

## Unhide a worksheet

The sheet tab menu has no **Unhide** command. Hidden worksheets stay in the **List All Sheets** list, and selecting a hidden worksheet shows it again.

1. Select the **List All Sheets** button in the sheet tab bar.

   ![List All Sheets button in the sheet tab bar](../images/MAUI_Spreadsheet_AllSheet.png)

2. Select the hidden worksheet in the list. Hidden worksheets are drawn with the hidden style of the list.

   ![List All Sheets menu with a hidden worksheet](../images/MAUI_Spreadsheet_HideSheetVisible.png)

3. The worksheet becomes visible again, its tab returns to the tab bar, and it becomes the active sheet.

You cannot show a hidden worksheet this way while the workbook is protected. Unprotect the workbook first.

## Manage worksheet visibility

| Task | How |
| --- | --- |
| Hide the active worksheet | Open the tab menu and select **Hide**. |
| Show a hidden worksheet | Select it in the **List All Sheets** list. |
| See which worksheets are hidden | Open the **List All Sheets** list. |

Worksheets that are marked "very hidden" in the source workbook are not shown in the **List All Sheets** list. The repository does not describe a way to show them from the UI.

## Change worksheet visibility from code

Use `SetWorksheetVisibilityAsync`, which identifies the worksheet by its stable identifier.

```csharp
public Task<SpreadsheetOperationResult> SetWorksheetVisibilityAsync(
    string id,
    bool visible,
    CancellationToken cancellationToken = default)
```

| Parameter | Description |
| --- | --- |
| `id` | The identifier of the worksheet. |
| `visible` | `true` shows the worksheet. `false` hides it. |
| `cancellationToken` | A token that cancels the operation. |

Get the identifier and the current state from `GetWorkbookSnapshotAsync`, which returns the `Id`, `Name`, and `Visible` values of every worksheet. Call `InitializeAsync` first, because the methods return the `NotInitialized` result code before the control is ready.

The following sample hides the worksheet named `Sheet2` and shows it again.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetWorksheetSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <HorizontalStackLayout Spacing="8">
            <Button Text="Hide Sheet2" Clicked="HideSheet_Clicked" />
            <Button Text="Show Sheet2" Clicked="ShowSheet_Clicked" />
        </HorizontalStackLayout>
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

    private async void HideSheet_Clicked(object? sender, EventArgs e) => await SetVisibilityAsync(false);

    private async void ShowSheet_Clicked(object? sender, EventArgs e) => await SetVisibilityAsync(true);

    private async Task SetVisibilityAsync(bool visible)
    {
        SpreadsheetOperationResult initialized = await Spreadsheet.InitializeAsync();
        if (!initialized.Succeeded)
        {
            await DisplayAlert("Not ready", $"{initialized.Code}: {initialized.Message}", "OK");
            return;
        }

        SpreadsheetOperationResult<SpreadsheetWorkbookSnapshot> snapshot = await Spreadsheet.GetWorkbookSnapshotAsync();
        SpreadsheetWorksheetInfo? sheet = snapshot.Value?.Sheets.FirstOrDefault(s => s.Name == "Sheet2");
        if (sheet is null)
        {
            await DisplayAlert("Not found", "The workbook has no worksheet named Sheet2.", "OK");
            return;
        }

        SpreadsheetOperationResult result = await Spreadsheet.SetWorksheetVisibilityAsync(sheet.Id, visible);
        if (!result.Succeeded)
        {
            await DisplayAlert("Change failed", $"{result.Code}: {result.Message}", "OK");
        }
    }
}

{% endhighlight %}
{% endtabs %}

To react when visibility changes, handle the `WorksheetVisibilityChanged` event. Its arguments expose the worksheet through the `Worksheet` property.

## See also

* [Add a worksheet](./add-sheet)
* [Delete a worksheet](./delete-sheet)
* [Rename a worksheet](./rename-sheet)
