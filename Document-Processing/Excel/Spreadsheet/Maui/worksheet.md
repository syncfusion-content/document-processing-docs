---
layout: post
title: Worksheet in .NET MAUI Spreadsheet | Syncfusion
description: Learn to add, delete, rename, hide, and show worksheets in the .NET MAUI Spreadsheet, and manage row headers, column headers, and grid lines.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Worksheet in .NET MAUI Spreadsheet

## Add a worksheet

A workbook in the [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) can contain several worksheets. Users add a worksheet from the sheet tab bar at the bottom of the control. The ribbon does not contain a command for adding worksheets.

### Add a worksheet with the Add Sheet button

1. Look at the sheet tab bar at the bottom of the Spreadsheet. It shows one tab for each visible worksheet.

2. Select the **+** button (**Add Sheet**) at the left of the tab bar.

   ![Add Sheet button in the sheet tab bar](./images/maui-spreadsheet-add-sheet.png)

3. A new blank worksheet is inserted directly after the active worksheet, and it becomes the active sheet.

   ![New worksheet inserted after the active worksheet](./images/maui-spreadsheet-empty-sheet.png)

The Add Sheet button is disabled when the workbook does not allow inserting sheets, and while a password-protected workbook is being opened.

### Insert a worksheet from the sheet tab menu

1. Open the menu of a sheet tab. On desktop, right-click the tab.
2. Select **Insert**.

The menu is part of the sheet tab bar. The repository does not describe how to open this menu with touch on Android and iOS, so that gesture could not be verified.

> **Note** The names of new worksheets and their position come from the Spreadsheet engine that the control hosts. The repository does not document the default name, so it is not listed here.

### Add a worksheet from code

Use `AddSheetAsync` or `AddWorksheetAsync`. Each returns a [Task<SpreadsheetOperationResult>](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_AddWorksheetAsync_System_String_System_Nullable_System_Int32__System_Threading_CancellationToken_).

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

To react when a worksheet is added by the user or by code, handle the [WorksheetAdded](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_WorksheetAdded) event. Its arguments expose the worksheet through the `Worksheet` property, which has the `Id`, `Name`, and `Visible` members.

## Delete a worksheet

Users delete a worksheet from the menu of its sheet tab. The ribbon does not contain a command for deleting worksheets.

### Delete a worksheet from the sheet tab menu

1. Open the menu of the sheet tab that you want to delete. On desktop, right-click the tab.

   ![Sheet tab menu with the Delete command](./images/maui-spreadsheet-delete-context-menu.png)

2. Select **Delete**.
3. A confirmation dialog appears with this message: "You can't undo deleting sheets, and you might be removing some data. If you don't need it, click OK to delete." Select **OK** to delete the worksheet, or cancel the dialog to keep it.

   ![Confirmation dialog for deleting a worksheet](./images/maui-spreadsheet-delete-confirm-dialog.png)

4. The worksheet and its tab are removed from the workbook.

The sheet tab menu is part of the sheet tab bar. The repository does not describe how to open this menu with touch on Android and iOS, so that gesture could not be verified.

### Limitations

* A workbook must keep at least one visible worksheet. When only one visible worksheet remains, the **Delete** and **Hide** commands in the menu are disabled. If a delete is attempted anyway, a dialog shows "A Workbook must contain at least one visible worksheet."
* The **Delete** command is disabled when the workbook does not allow deleting sheets, and when the workbook is protected.
* A delete cannot be undone.

### Delete a worksheet from code

The Spreadsheet `DeleteWorksheetAsync` or `RemoveSheet` for [DeleteWorksheet](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_RemoveSheet_System_String_System_Threading_CancellationToken_). Each returns a `Task<SpreadsheetOperationResult>`.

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

## Rename a worksheet

Users rename a worksheet by editing the text of its sheet tab. The ribbon does not contain a command for renaming worksheets.

### Rename a worksheet from the sheet tab

1. Select the tab of the worksheet that you want to rename so that it becomes the active sheet.
2. Double-click the active tab, or open the tab menu and select **Rename**. On desktop, right-click the tab to open the menu.

   ![Sheet tab menu with the Rename command](./images/maui-spreadsheet-rename.png)

3. The tab text becomes an editable box. Type the new name.

   ![Sheet tab in edit mode with the new name](./images/maui-spreadsheet-rename-sheet.png)

4. Press **Enter**, or select outside the tab, to apply the name. The tab shows the new name.

The sheet tab menu is part of the sheet tab bar. The repository does not describe how to open this menu with touch on Android and iOS, so that gesture could not be verified.

### Name rules

The Spreadsheet shows an alert and keeps the old name in these cases.

| Case | Message |
| --- | --- |
| The name is empty. | "Sheet name cannot be empty." |
| Another sheet already uses the name. | "Sheet name already exists. Please enter another name." |

Other name rules, such as the maximum length or invalid characters, could not be verified from the repository.

### Rename a worksheet from code

Use `RenameWorksheetAsync` [RenameSheet](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_RenameWorksheetAsync_System_String_System_String_System_Threading_CancellationToken_), which identifies the worksheet by its stable identifier.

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

## Sheet visibility

A hidden worksheet stays in the workbook, but its tab is removed from the sheet tab bar. Users hide and unhide worksheets from the sheet tab bar. The ribbon does not contain a command for sheet visibility.

### Hide a worksheet

1. Open the menu of the sheet tab that you want to hide. On desktop, right-click the tab.

   ![Sheet tab menu with the Hide command](./images/maui-spreadsheet-hide-sheet.png)

2. Select **Hide**.
3. The tab disappears from the sheet tab bar, and the Spreadsheet shows another visible worksheet.

At least one worksheet must stay visible. When only one visible worksheet remains, the **Hide** command is disabled.

### Unhide a worksheet

The sheet tab menu has no **Unhide** command. Hidden worksheets stay in the **List All Sheets** list, and selecting a hidden worksheet shows it again.

1. Select the **List All Sheets** button in the sheet tab bar.

   ![List All Sheets button in the sheet tab bar](./images/maui-spreadsheet-all-sheet.png)

2. Select the hidden worksheet in the list. Hidden worksheets are drawn with the hidden style of the list.

   ![List All Sheets menu with a hidden worksheet](./images/maui-spreadsheet-hide-sheet-visible.png)

3. The worksheet becomes visible again, its tab returns to the tab bar, and it becomes the active sheet.

You cannot show a hidden worksheet this way while the workbook is protected. Unprotect the workbook first.

### Manage worksheet visibility

| Task | How |
| --- | --- |
| Hide the active worksheet | Open the tab menu and select **Hide**. |
| Show a hidden worksheet | Select it in the **List All Sheets** list. |
| See which worksheets are hidden | Open the **List All Sheets** list. |

Worksheets that are marked "very hidden" in the source workbook are not shown in the **List All Sheets** list. The repository does not describe a way to show them from the UI.

### Change worksheet visibility from code

Use `SetWorksheetVisibilityAsync` [WorksheetVisibility](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_SetWorksheetVisibilityAsync_System_String_System_Boolean_System_Threading_CancellationToken_), which identifies the worksheet by its stable identifier.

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

To react when visibility changes, handle the `WorksheetVisibilityChanged` [WorksheetVisiblity](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_WorksheetVisibilityChanged) event. Its arguments expose the worksheet through the `Worksheet` property.

## Show or hide grid lines

Grid lines are the lines between the cells of a worksheet. Users hide or show them from the **View** tab of the ribbon.

### Hide the grid lines

1. Select the **View** tab in the ribbon. The **Show** group contains the **Hide Headers** and **Hide Gridlines** commands.

   ![View tab of the ribbon with the Show group](./images/maui-spreadsheet-grid-lines-view-tab.png)

2. Select **Hide Gridlines**. The ScreenTip reads "Hide the gridlines between cells."

   ![Hide Gridlines command in the Show group](./images/maui-spreadsheet-grid-lines-hide-command.png)

3. The lines between the cells disappear. The command caption changes to **Show Gridlines**.

   ![Worksheet with the grid lines hidden](./images/maui-spreadsheet-grid-lines-hidden.png)

### Show the grid lines again

1. Stay on the **View** tab.
2. Select **Show Gridlines**. The ScreenTip reads "Show the gridlines between cells."
3. The grid lines return, and the caption changes back to **Hide Gridlines**.

   ![Worksheet with the grid lines visible](./images/maui-spreadsheet-grid-lines-view-tab.png)

### Notes

* The command is a plain button, not a toggle. The caption shows the action that the next click performs.
* The caption and state always follow the state that the Spreadsheet reports.
* The command is disabled until the Spreadsheet has finished loading. Its ScreenTip explains why.
* The repository does not state whether the setting applies to the active worksheet only or to every worksheet, so this behavior could not be verified.

### Show or hide grid lines from code

The [Show Gridlines](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_ShowGridlines) property of `SfSpreadsheet` is a two-way bindable property. Its default value is `true`. Setting it to `false` hides the grid lines, and setting it to `true` shows them. A value that you set before the control is initialized is applied after initialization.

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

## Show or hide headers

The row headers (1, 2, 3, ...) and column headers (A, B, C, ...) frame the cells of a worksheet. Users hide or show them from the **View** tab of the ribbon.

### Hide the row and column headers

1. Select the **View** tab in the ribbon. The **Show** group contains the **Hide Headers** and **Hide Gridlines** commands.

   ![View tab of the ribbon with the Show group](./images/maui-spreadsheet-grid-lines-view-tab.png)

2. Select **Hide Headers**. The ScreenTip reads "Hide the row and column headers."

   ![Hide Headers command in the Show group](./images/maui-spreadsheet-hide-header-command.png)

3. The row and column headers disappear from the worksheet. The command caption changes to **Show Headers**.

   ![Worksheet with the row and column headers hidden](./images/maui-spreadsheet-header-hidden.png)

### Show the row and column headers again

1. Stay on the **View** tab.
2. Select **Show Headers**. The ScreenTip reads "Show the row and column headers."
3. The headers return, and the caption changes back to **Hide Headers**.

   ![Worksheet with the row and column headers visible](./images/maui-spreadsheet-grid-lines-view-tab.png)

### Notes

* The command is a plain button, not a toggle. The caption shows the action that the next click performs.
* The caption and state always follow the state that the Spreadsheet reports. The ribbon does not change the caption before the Spreadsheet confirms the change.
* The command is disabled until the Spreadsheet has finished loading. Its ScreenTip explains why.
* The setting belongs to the worksheet view. The repository does not state whether the setting applies to the active worksheet only or to every worksheet, so this behavior could not be verified.

### Show or hide headers from code

The [ShowHeaders](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.Spreadsheet.SfSpreadsheet.html#Syncfusion_Maui_Spreadsheet_SfSpreadsheet_ShowHeaders) property of `SfSpreadsheet` is a two-way bindable property. Its default value is `true`. Setting it to `false` hides the headers, and setting it to `true` shows them. A value that you set before the control is initialized is applied after initialization.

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

### See also

* [Show or hide grid lines](#show-or-hide-grid-lines)
* [Sheet visibility](#sheet-visibility)
* [Getting started](./getting-started)
