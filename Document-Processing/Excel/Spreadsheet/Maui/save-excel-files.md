---
layout: post
title: Save Excel Files in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to save Excel workbooks in the .NET MAUI Spreadsheet using ribbon commands and code, including supported file formats and limitations.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Save Excel Files in .NET MAUI Spreadsheet

## Save Excel files from the ribbon in .NET MAUI Spreadsheet

The [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) lets users save the current workbook from the **File** tab of the ribbon. The **Save As** command offers two formats. After the user chooses a format, the platform shows its own save dialog so that the user can pick the destination.

### Save a workbook

1. Select the **File** tab in the ribbon. The **File Operations** group contains **New**, **Open**, **Save As**, and **Print**.

   ![File tab of the Spreadsheet ribbon with the File Operations group](./images/maui-spreadsheet-print-ribbon.png)
2. Select **Save As**. A drop-down menu lists the available formats. The ScreenTip of the command reads "Choose an Excel save format."

   ![Save As drop-down listing the two save formats](./images/maui-spreadsheet-saveoptions.png)
3. Select a format from the menu.

   | Menu item | Format | Extension |
   | --- | --- | --- |
   | Microsoft Excel (.xlsx) | Excel Workbook | `.xlsx` |
   | Comma-separated values (.csv) | Comma-Separated Values | `.csv` |

4. The save dialog of the platform appears, with the workbook name set to **Workbook** and the extension of the chosen format. Choose the destination folder and confirm.

   ![Platform save dialog with the suggested file name Workbook.xlsx](./images/maui-spreadsheet-savedialog.png)

5. The Spreadsheet writes the file to the chosen destination.

If the user cancels the save dialog, no file is written and the workbook stays open as it was.

> **Note:** The **Save As** command is disabled until the Spreadsheet has finished loading. Its ScreenTip explains why the command is unavailable.

### How the save dialog works on each platform

| Platform | Save dialog |
| --- | --- |
| Windows | The Windows file save picker, filtered to the extension of the chosen format. If the user selects an existing file, the picker asks to replace it. |
| Android | The system "create document" picker (Storage Access Framework), with the file type of the chosen format. |
| iOS | The system document picker in export mode, which copies the file to the chosen location. |
| Mac Catalyst | The repository sends the workbook to native code on this platform, but the Mac Catalyst save dialog could not be verified in the source. Test the workflow on a Mac before you document or ship it. |

### Format behavior

* **`.xlsx`:** The Spreadsheet saves the whole workbook, with all of its worksheets.
* **`.csv`:** The Spreadsheet saves only the **active worksheet**, as comma-separated text. A value that contains a comma, a double quote, or a line break is enclosed in double quotes. Select the worksheet that you want to save before you choose this format.

Both formats are created on the device. The Spreadsheet does not use a server or a save service, so no network connection is needed.

### Notes

* The suggested file name is `Workbook` plus the extension of the chosen format. The Spreadsheet does not use the name of the file that was opened.
* The repository does not describe which workbook features, such as formatting and formulas, are kept when the active worksheet is saved as `.csv`. This behavior could not be verified.
* The repository states that checks of Save As on real devices are still outstanding on Windows, Android, iOS, and Mac Catalyst, including where each platform delivers the saved file.

### Save a workbook from code

To save without user interaction, use the `SaveAsAsync` method. See [Save methods](#save-methods-in-net-maui-spreadsheet).

## Save methods in .NET MAUI Spreadsheet

Users save workbooks from the ribbon, as described in [Save Excel files from the ribbon](#save-excel-files-from-the-ribbon-in-net-maui-spreadsheet). To save a workbook from code, use the `SaveAsAsync` method of `SfSpreadsheet`. The method has two public overloads. Both write the workbook in `.xlsx` format and return a `Task<SpreadsheetOperationResult>`.

All types on this page are in the `Syncfusion.Maui.Spreadsheet` namespace.

### SaveAsAsync overloads

#### Save to a stream

```csharp
public async Task<SpreadsheetOperationResult> SaveAsAsync(
    Stream stream,
    CancellationToken cancellationToken = default)
```

| Parameter | Description |
| --- | --- |
| `stream` | A writable stream. The workbook is written at the current position of the stream. The method does not close the stream. |
| `cancellationToken` | A token that cancels the operation. |

The method throws an `ArgumentException` when `stream` is `null` or not writable. It throws an `OperationCanceledException` when the caller cancels.

#### Save to a file path

```csharp
public async Task<SpreadsheetOperationResult> SaveAsAsync(
    string filePath,
    CancellationToken cancellationToken = default)
```

| Parameter | Description |
| --- | --- |
| `filePath` | The full path of the target file. The folder must already exist. |
| `cancellationToken` | A token that cancels the operation. |

The method writes to a temporary file in the same folder, and then replaces the target. If the save fails or is canceled, the target file stays unchanged and the temporary file is removed. The method throws an `ArgumentNullException` when `filePath` is `null`, and an `ArgumentException` when it is empty or white space.

### Result values

Both overloads return a `SpreadsheetOperationResult` with `Succeeded`, `Code`, `Message`, and `RequestId` members. The save methods return these failure codes.

| Code | Meaning |
| --- | --- |
| `NotInitialized` | The spreadsheet is not initialized yet. |
| `Disposed` | The control has been disposed. |
| `FileTooLarge` | The workbook is larger than 50 MiB. |
| `InvalidResponse` | The saved data was invalid. |
| `SaveFailed` | The export failed, or the stream or file could not be written. |

### Supported scenarios

| Scenario | Overload |
| --- | --- |
| Save to a file in the application's data folder | `SaveAsAsync(string, CancellationToken)` |
| Save to a stream that you manage, such as a `MemoryStream` | `SaveAsAsync(Stream, CancellationToken)` |
| Save to `.csv` | Not available through the API. Use the ribbon **Save As** command. |

### Example: save to a file

The following sample saves the workbook to the private data folder of the application. Initialize the control first, because the save methods return `NotInitialized` before that.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetSaveSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Save workbook" Clicked="SaveWorkbook_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.Spreadsheet;

namespace SpreadsheetSaveSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private async void SaveWorkbook_Clicked(object? sender, EventArgs e)
    {
        SpreadsheetOperationResult initialized = await Spreadsheet.InitializeAsync();
        if (!initialized.Succeeded)
        {
            await DisplayAlert("Not ready", $"{initialized.Code}: {initialized.Message}", "OK");
            return;
        }

        string path = Path.Combine(FileSystem.AppDataDirectory, "Workbook.xlsx");
        SpreadsheetOperationResult result = await Spreadsheet.SaveAsAsync(path);

        await DisplayAlert(
            result.Succeeded ? "Saved" : "Save failed",
            result.Succeeded ? path : $"{result.Code}: {result.Message}",
            "OK");
    }
}

{% endhighlight %}
{% endtabs %}

### Example: save to a stream

The following handler saves the workbook to a `MemoryStream`. Add it to the code-behind class of the previous sample.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

private async Task<byte[]?> SaveToBytesAsync()
{
    using MemoryStream stream = new();
    SpreadsheetOperationResult result = await Spreadsheet.SaveAsAsync(stream);

    return result.Succeeded ? stream.ToArray() : null;
}

{% endhighlight %}
{% endtabs %}

### Best practices

* Wait for `InitializeAsync` to succeed before you call a save method.
* Check `SpreadsheetOperationResult.Succeeded` after every call. Use `Code` for program logic and show `Message` to the user.
* Use the path overload for files that your application manages. It protects an existing file from a partial write.
* Use the stream overload when you upload the workbook, or when the destination is not a local file.
* Pass a `CancellationToken` so that users can cancel a long save.

## Supported Excel versions for saving files in .NET MAUI Spreadsheet

This page lists the formats that the [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) can save, and the Excel versions that open those formats.

### Supported save formats

| Format | Extension | Opened by | Ribbon **Save As** | `SaveAsAsync` API | What is saved |
| --- | --- | --- | --- | --- | --- |
| Excel Workbook | `.xlsx` | Excel 2007 and later | Yes | Yes | The whole workbook |
| Comma-Separated Values | `.csv` | Any application that reads CSV | Yes | No | The active worksheet only |

Both formats are created on the device. The Spreadsheet does not use a server or a save service.

> **Note:** The "Opened by" column describes which Excel versions read each format in general. It is not a tested compatibility matrix. The MAUI Spreadsheet repository does not list tested Excel versions, so compatibility with a specific Excel release could not be verified.

The `.xls`, `.xlsm`, and `.xlsb` formats are not supported for saving.

### Compatibility information

* **Limits:** The `SaveAsAsync` API accepts a workbook of up to 50 MiB. Larger workbooks return `FileTooLarge`. The `.csv` export from the ribbon uses the same 50 MiB limit.
* **CSV output:** The `.csv` file contains the cell values of the active worksheet. Trailing empty cells in a row and trailing empty rows are left out, and each line ends with a carriage return and a line feed.
* **Save dialog:** Saving from the ribbon uses the native save dialog of the platform. See [Save Excel files from the ribbon](#save-excel-files-from-the-ribbon-in-net-maui-spreadsheet).

### Limitations

* The `SaveAsAsync` API always writes `.xlsx` data. It cannot write `.csv`. To save a `.csv` file, use the ribbon **Save As** command.
* A `.csv` file holds the active worksheet only. Other worksheets of the workbook are not saved.
* The repository does not describe which workbook features are lost when a workbook is saved as `.csv`. This behavior could not be verified.
* The repository lists checks of Save As on real devices as outstanding for Windows, Android, iOS, and Mac Catalyst.

### See also

* [Save Excel files from the ribbon](#save-excel-files-from-the-ribbon-in-net-maui-spreadsheet)
* [Save methods](#save-methods-in-net-maui-spreadsheet)
* [Supported Excel versions for opening files](./open-excel-files#supported-excel-versions-for-opening-files-in-net-maui-spreadsheet)
* [Getting started](./getting-started)
