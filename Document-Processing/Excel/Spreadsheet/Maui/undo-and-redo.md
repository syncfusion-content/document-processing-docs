---
layout: post
title: Undo and Redo in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to undo and redo changes from the Home tab of the Syncfusion .NET MAUI Spreadsheet ribbon, and how to call undo and redo from code.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Undo and redo in .NET MAUI Spreadsheet

Undo reverses the most recent change to the workbook. Redo applies the change that you last undid. The commands are in the **Home** tab of the ribbon.

## Undo a change using the ribbon

1. Make a change, for example type a value in a cell or apply bold formatting.
2. Select the **Home** tab in the ribbon.
3. Select **Undo**. The ScreenTip reads "Undo (Ctrl+Z)" and "Undo the last spreadsheet action."

   ![Undo and Redo commands in the Home tab](./images/maui-spreadsheet-undo-redo.png)

4. The Spreadsheet restores the cell or the formatting to the state before the change.

## Redo a change using the ribbon

1. After you undo a change, select the **Home** tab.
2. Select **Redo**. The ScreenTip reads "Redo (Ctrl+Y)" and "Redo the last undone spreadsheet action."
3. The Spreadsheet applies the change again.

## Location of the commands

| Layout | Location |
| --- | --- |
| Desktop (Windows and Mac Catalyst) | The **Undo** group, which is the first group of the **Home** tab. **Undo** is above **Redo**. |
| Mobile (Android and iOS) | The **Font** group of the **Home** tab, in the row with Bold, Italic, Underline, and Strikethrough. |

## Keyboard shortcuts

The ScreenTips list **Ctrl+Z** for Undo and **Ctrl+Y** for Redo.

## Expected behavior

* **Undo** [CanUndo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_CanUndo) is enabled only when there is a change to undo, and **Redo** [CanRedo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_CanRedo) is enabled only when there is an undone change to redo. What happens to the redo history when you make a new change after an undo could not be verified from the repository.
* Both commands are disabled until the Spreadsheet has finished loading, while it is busy, and when the selection cannot be edited.
* The ribbon and the code API share the same history.
* Edits that you make in cells, and formatting changes such as bold, italic, underline, strikethrough, font family, and font size, are recorded in the history.
* A paste is recorded as one history step.

## Limitations

* The repository does not list every operation that the history records. Test the operations that your application relies on.
* The history limit could not be verified from the repository.
* The repository does not state whether opening or creating a workbook clears the history, so that behavior could not be verified.

## Undo and redo from code

`SfSpreadsheet` provides two methods and two read-only properties.

| Member | Description |
| --- | --- |
| `UndoAsync(CancellationToken cancellationToken = default)` | Undoes the most recent change. Returns a `Task<SpreadsheetOperationResult>`. |
| `RedoAsync(CancellationToken cancellationToken = default)` | Reapplies the most recently undone change. Returns a `Task<SpreadsheetOperationResult>`. |
| `CanUndo` | A read-only bindable property. `true` when there is a change to undo. |
| `CanRedo` | A read-only bindable property. `true` when there is a change to redo. |

When there is nothing to undo or redo, the method does not throw. It returns a failed result with the code `NothingToUndo` or `NothingToRedo`. Other failure codes include `NotInitialized`, `Disposed`, `Busy`, and `Timeout`. Cancellation throws an `OperationCanceledException`.

The following sample sets a cell value, and then lets the user undo and redo it with two buttons. Call the methods after the control is initialized.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetHistorySample.MainPage">
    <Grid RowDefinitions="Auto,Auto,*" Padding="8" RowSpacing="8">
        <HorizontalStackLayout Spacing="8">
            <Button Text="Undo" Clicked="Undo_Clicked"
                    IsEnabled="{Binding CanUndo, Source={x:Reference Spreadsheet}}" />
            <Button Text="Redo" Clicked="Redo_Clicked"
                    IsEnabled="{Binding CanRedo, Source={x:Reference Spreadsheet}}" />
        </HorizontalStackLayout>
        <Label x:Name="StatusLabel" Grid.Row="1" Text="Initializing..." />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="2" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.Spreadsheet;

namespace SpreadsheetHistorySample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    protected override async void OnAppearing()
    {
        base.OnAppearing();

        SpreadsheetOperationResult initialized = await Spreadsheet.InitializeAsync();
        if (!initialized.Succeeded)
        {
            StatusLabel.Text = $"Initialization failed ({initialized.Code}): {initialized.Message}";
            return;
        }

        SpreadsheetOperationResult result = await Spreadsheet.SetCellValueAsync("A1", "Sample text");
        StatusLabel.Text = result.Succeeded
            ? "A1 was set. Use Undo and Redo."
            : $"Set failed ({result.Code}): {result.Message}";
    }

    private async void Undo_Clicked(object? sender, EventArgs e)
    {
        SpreadsheetOperationResult result = await Spreadsheet.UndoAsync();
        StatusLabel.Text = result.Succeeded ? "Undone." : $"{result.Code}: {result.Message}";
    }

    private async void Redo_Clicked(object? sender, EventArgs e)
    {
        SpreadsheetOperationResult result = await Spreadsheet.RedoAsync();
        StatusLabel.Text = result.Succeeded ? "Redone." : $"{result.Code}: {result.Message}";
    }
}

{% endhighlight %}
{% endtabs %}

> **Note** The sample does not verify whether a change made with `SetCellValueAsync` [SetCellValue](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_SetCellValueAsync_System_String_System_Object_System_Threading_CancellationToken_) method is added to the history. The repository documents that `UndoAsync` uses the same history as the ribbon **Undo** button, but it does not state which code operations add entries. Make a change in the worksheet by typing in a cell to test undo.

## See also

* [Sort](./sort)
* [Find and replace](./find-and-replace)
* [Getting started](./getting-started)
