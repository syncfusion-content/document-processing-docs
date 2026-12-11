---
layout: post
title: Freeze Panes in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to freeze and unfreeze rows and columns, set frozen panes from code, and understand the limitations.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Freeze panes in .NET MAUI Spreadsheet

Freeze Panes keeps the rows above the selected cell and the columns to the left of the selected cell visible while the user scrolls the rest of the worksheet. The command is in the **Freeze** group of the **View** tab.

## Freeze panes using the ribbon

1. Select the cell that sits below the rows and to the right of the columns that you want to keep visible. For example, select **B3** to freeze rows 1 and 2 and column A.
2. Select the **View** tab in the ribbon.

   ![View tab of the ribbon with the Freeze group](./images/maui-spreadsheet-freeze-pane-view-tab.png)

3. In the **Freeze** group, select **Freeze Panes**. The ScreenTip reads "Freeze the rows above and the columns to the left of the selected cell."

   ![Freeze Panes command in the Freeze group](./images/maui-spreadsheet-freeze-pane-command.png)

4. Scroll the worksheet. The frozen rows and columns stay in place, and the other cells scroll.

   Verify the result as shown in the following image.

   ![Worksheet with frozen rows and columns while scrolling](./images/maui-spreadsheet-freeze-pane-result.png)

## Unfreeze panes using the ribbon

After you freeze panes, the command caption changes to **Unfreeze Panes**. The ScreenTip reads "Unfreeze all frozen rows and columns."

1. Select the **View** tab.
2. Select **Unfreeze Panes**.
3. The frozen rows and columns scroll with the rest of the worksheet. The caption returns to **Freeze Panes**.

   ![Worksheet after the panes are unfrozen](./images/maui-spreadsheet-freeze-pane-view-tab.png)

**Unfreeze Panes** clears both the frozen rows and the frozen columns, even when you froze them with **Freeze Rows** or **Freeze Columns**.

## Expected behavior

* The command acts on the active worksheet only.
* The freeze position comes from the active cell when you select the command, not from the cell you selected earlier.
* The command is disabled until the Spreadsheet has finished loading, and while it is busy. It is also disabled when no cell is selected. The ScreenTip of the disabled command explains the reason: "Select a cell to set the freeze position."
* The caption shows **Unfreeze Panes** whenever any row or column is frozen.

For restrictions, see [Freeze pane limitations](#freeze-pane-limitations-in-net-maui-spreadsheet).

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

## Freeze rows in .NET MAUI Spreadsheet

Freeze Rows keeps the rows above the selected cell visible while the user scrolls down the worksheet. The command only changes the rows. Columns that are already frozen stay frozen.

### Freeze rows using the ribbon

1. Select any cell in the row below the last row that should remain visible. For example, select **A3** to freeze rows 1 and 2.
2. Select the **View** tab in the ribbon.
3. In the **Freeze** group, select **Freeze Rows**. The ScreenTip reads "Freeze the rows above the selected cell."

   ![Freeze Rows command in the Freeze group of the View tab](./images/maui-spreadsheet-freeze-row-command.png)

4. Scroll down the worksheet. The frozen rows stay at the top.

   Verify the result as shown in the following image.

   ![Worksheet with frozen rows while scrolling](./images/maui-spreadsheet-freeze-row-result.png)

### Unfreeze rows using the ribbon

After you freeze rows, the command caption changes to **Unfreeze Rows**. The ScreenTip reads "Unfreeze the frozen rows."

1. Select the **View** tab.
2. Select **Unfreeze Rows**.
3. The rows scroll with the worksheet again. Any frozen columns stay frozen.

### Expected behavior

* The frozen rows are the rows above the active cell. The row of the active cell is not frozen.
* The command acts on the active worksheet only.
* Freeze Rows and Freeze Columns work independently. Freezing rows does not remove frozen columns, and unfreezing rows does not remove frozen columns.
* If you select a cell in row 1, no row is above it, so no row is frozen.
* The command is disabled until the Spreadsheet has finished loading, while it is busy, and when no cell is selected.

For restrictions, see [Freeze pane limitations](#freeze-pane-limitations-in-net-maui-spreadsheet).

### Freeze rows from code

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

## Freeze columns in .NET MAUI Spreadsheet

Freeze Columns keeps the columns to the left of the selected cell visible while the user scrolls across the worksheet. The command only changes the columns. Rows that are already frozen stay frozen.

### Freeze columns using the ribbon

1. Select any cell in the column to the right of the last column that should remain visible. For example, select **C1** to freeze columns A and B.
2. Select the **View** tab in the ribbon.
3. In the **Freeze** group, select **Freeze Columns**. The ScreenTip reads "Freeze the columns to the left of the selected cell."

   ![Freeze Columns command in the Freeze group of the View tab](./images/maui-spreadsheet-freeze-pane-view-tab.png)

4. Scroll to the right. The frozen columns stay at the left edge.

   Verify the result as shown in the following image.

   ![Worksheet with frozen columns while scrolling](./images/maui-spreadsheet-freeze-column-result.png)

### Unfreeze columns using the ribbon

After you freeze columns, the command caption changes to **Unfreeze Columns**. The ScreenTip reads "Unfreeze the frozen columns."

1. Select the **View** tab.
2. Select **Unfreeze Columns**.
3. The columns scroll with the worksheet again. Any frozen rows stay frozen.

### Expected behavior

* The frozen columns are the columns to the left of the active cell. The column of the active cell is not frozen.
* The command acts on the active worksheet only.
* Freeze Columns and Freeze Rows work independently. Freezing columns does not remove frozen rows, and unfreezing columns does not remove frozen rows.
* If you select a cell in column A, no column is to its left, so no column is frozen.
* The command is disabled until the Spreadsheet has finished loading, while it is busy, and when no cell is selected.

For restrictions, see [Freeze pane limitations](#freeze-pane-limitations-in-net-maui-spreadsheet).

### Freeze columns from code

Set the `FrozenColumns` property of `SfSpreadsheet` to the number of columns to freeze. The value `0` removes the frozen columns. The property does not change `FrozenRows`.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetFreezeColumnsSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Freeze first 2 columns" Clicked="FreezeColumns_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

namespace SpreadsheetFreezeColumnsSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private void FreezeColumns_Clicked(object? sender, EventArgs e)
    {
        Spreadsheet.FrozenColumns = 2;
    }
}

{% endhighlight %}
{% endtabs %}

## Freeze pane limitations in .NET MAUI Spreadsheet

This page lists the restrictions that apply to **Freeze Panes**, **Freeze Rows**, and **Freeze Columns** in the [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor).

### Ribbon commands

* **A selected cell is required.** The three commands are disabled when no cell is selected. The ScreenTip reads "Select a cell to set the freeze position."
* **The freeze position cannot be typed.** The ribbon freezes at the active cell only. You cannot enter a row or column number. To freeze an exact number of rows or columns, set the `FrozenRows` and `FrozenColumns` properties from code.
* **The selection must not change during the command.** If the active cell changes before the Spreadsheet handles the command, the command fails with the message "The selection changed. Try again." Select the cell again and repeat the command.
* **A cell in the first row or the first column freezes nothing on that axis.** Freeze Rows needs at least one row above the active cell. Freeze Columns needs at least one column to the left.
* **Unfreeze Panes removes both axes.** Use **Unfreeze Rows** or **Unfreeze Columns** to remove only one axis.
* **The commands are unavailable while the Spreadsheet is loading or busy.**
* **Each command acts on the active worksheet.** Freeze settings of other worksheets are not changed.

### Code

* `FrozenRows` and `FrozenColumns` throw an `ArgumentException` for a negative value.
* A count that is larger than the number of rows or columns of the active worksheet is rejected with the message "The freeze counts are outside the sheet bounds." The property returns to the last confirmed value, and the `OperationFailed` event is raised.
* When the Spreadsheet engine has freezing turned off, the property change fails with the code `FEATURE_DISABLED`. The `SfSpreadsheet` class does not expose a public property to turn freezing off.

### Not verified

The following behaviors could not be verified from the MAUI Spreadsheet repository.

* Whether frozen panes are written to a workbook when you save it, and restored when you open it.
* The maximum number of rows or columns that can be frozen on a small screen.
* How frozen panes interact with hidden rows, hidden columns, and merged cells.

### See also

* [Freeze panes](#freeze-panes-in-net-maui-spreadsheet)
* [Freeze rows](#freeze-rows-in-net-maui-spreadsheet)
* [Freeze columns](#freeze-columns-in-net-maui-spreadsheet)
