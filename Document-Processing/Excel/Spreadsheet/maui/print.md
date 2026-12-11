---
layout: post
title: Print in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to print the active worksheet from the File tab of the Syncfusion .NET MAUI Spreadsheet ribbon, and what to expect on each platform.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Print in .NET MAUI Spreadsheet

The Print command prints the active worksheet. The command is in the **File Operations** group of the **File** tab.

## Print a worksheet using the ribbon

1. Select the worksheet that you want to print, so that it is the active sheet.
2. Select the **File** tab in the ribbon.
3. In the **File Operations** group, select **Print**. The ScreenTip reads "Print the active worksheet."

   ![Print command in the File Operations group](./images/maui-spreadsheet-print-ribbon.png)

4. The print preview or the print dialog of the platform appears. Choose the printer or the destination, and confirm.

   ![Print dialog shown after selecting Print](./images/maui-spreadsheet-print-dialog.png)

5. The Spreadsheet sends the worksheet to the printer or to the chosen destination.

   Verify the result as shown in the following image.

   ![Printed output of the active worksheet](./images/maui-spreadsheet-print-result.png)

## Print dialog behavior by platform

| Platform | Behavior |
| --- | --- |
| Windows | The Spreadsheet opens a print preview window that covers the available screen area, and prints from that window. |
| Android | The Spreadsheet renders each print page as an image, and then opens the Android print dialog with those pages. |
| iOS | The Spreadsheet renders each print page as an image, and then opens the iOS print dialog with those pages. |
| Mac Catalyst | The Spreadsheet renders each print page as an image. The repository does not state which print dialog Mac Catalyst shows, so that behavior could not be verified. |

N> The repository states that the print preview, the popup permission, and the physical or PDF output on each platform still need live validation. Test printing on each platform that you ship to.

## Expected behavior

* The command prints the active worksheet only. It does not print the other worksheets.
* The repository lists "active sheet without headers and grid lines" as an output that still needs live validation, so whether the printed page includes the row and column headers and the grid lines could not be verified.
* The command is enabled when the Spreadsheet has finished loading and is not busy.
* Printing can be turned off for the workbook. In that case the command fails with the code `FEATURE_DISABLED`. The `SfSpreadsheet` class does not expose a public property to turn printing off.
* Only one print capture can run at a time on Android and iOS. A second request while one runs fails with the code `Busy`.

## Limitations

* A page larger than the capture limits on Android and iOS fails with the code `PrintTooLarge`. The limit is 500 pages, 8 MiB per page image, and 64 MiB in total.
* An empty page image fails with the code `EmptyImage`, and a capture that takes too long fails with the code `Timeout`.
* When a print capture fails on Android or iOS, the `OperationFailed` event of `SfSpreadsheet` is raised with the member name `Print` and the failure code. The message is "The print pages could not be captured."
* A print preview range, page size, orientation, margins, and header or footer options could not be verified from the repository. The Print command has no page setup options.
* A public API for printing is not available in `SfSpreadsheet`. The repository does not expose a print method, so printing by code could not be documented.

## Handle print failures

The following sample shows how to read print failures on Android and iOS by handling the `OperationFailed` event.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetPrintSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Label x:Name="StatusLabel" Text="Use File > Print in the ribbon." />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.Spreadsheet;

namespace SpreadsheetPrintSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        Spreadsheet.OperationFailed += Spreadsheet_OperationFailed;
    }

    private void Spreadsheet_OperationFailed(object? sender, SpreadsheetOperationFailedEventArgs e)
    {
        StatusLabel.Text = $"{e.MemberName} failed ({e.Result.Code}): {e.Result.Message}";
    }
}

{% endhighlight %}
{% endtabs %}

## See also

* [Open Excel files from the ribbon](./open-excel-files#open-excel-files-from-the-ribbon-in-net-maui-spreadsheet)
* [Save Excel files from the ribbon](./save-excel-files#save-excel-files-from-the-ribbon-in-net-maui-spreadsheet)
* [Show or hide headers](./worksheet#show-or-hide-headers-in-net-maui-spreadsheet)
