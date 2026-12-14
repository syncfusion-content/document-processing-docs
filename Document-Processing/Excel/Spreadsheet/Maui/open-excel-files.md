---
layout: post
title: Open Excel Files in .NET MAUI Spreadsheet | Syncfusion
description: Learn how to open Excel and CSV workbooks from the ribbon or code, supported formats, and limitations.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Open Excel Files in .NET MAUI Spreadsheet

## Open Excel files from the ribbon in .NET MAUI Spreadsheet

The [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) lets users open a workbook from the **File** tab of the ribbon. The **Open** command starts the file picker of the operating system. After the user chooses a file, the Spreadsheet replaces the current workbook with the chosen one.

### Open a workbook

1. Select the **File** tab in the ribbon. The **File Operations** group contains four commands: **New**, **Open**, **Save As**, and **Print**.

   **Screenshot unavailable in the repository:** File tab of the Spreadsheet ribbon with the File Operations group
2. Select **Open**. The ScreenTip of the command reads "Choose an Excel workbook to open."

   **Screenshot unavailable in the repository:** Open command in the File Operations group
3. The file picker of the platform appears. Browse to the folder that contains the workbook and select an `.xlsx` or `.csv` file.

   **Screenshot unavailable in the repository:** Platform file picker showing supported workbook files
4. Confirm the selection. The Spreadsheet reads the file and shows its data in place of the previous workbook.

   **Screenshot unavailable in the repository:** Workbook displayed in the Spreadsheet after opening
If the user closes the picker without choosing a file, nothing changes and the current workbook stays open.

> **Note:** The **Open** command is disabled until the Spreadsheet has finished loading. Its ScreenTip explains why the command is unavailable.

### Supported file types in the picker

The Spreadsheet opens two file types: Excel Workbook (`.xlsx`) and Comma-Separated Values (`.csv`). The file picker filters the list to these types. The filter depends on the platform.

| Platform | Types shown in the picker |
| --- | --- |
| Windows | `.xlsx`, `.csv` |
| Android | Excel Workbook (`.xlsx`), CSV |
| iOS | Excel Workbook (`.xlsx`), CSV |
| Mac Catalyst | Excel Workbook (`.xlsx`), CSV |

For more details, see [Supported Excel versions](#supported-excel-versions-for-opening-files-in-net-maui-spreadsheet).

### What happens after the file opens

* The opened workbook replaces the workbook that was loaded before. The ribbon, formula bar, and sheet tabs update to show the new workbook.
* An `.xlsx` file keeps its worksheets.
* A `.csv` file opens as a workbook that has one worksheet named **Sheet1**.
* The Spreadsheet reads both file types on the device. No network connection or server is needed.

### Limits and notes

* The maximum file size is 10 MiB. Empty files are rejected.
* A `.csv` file can have at most 1,048,576 rows and 16,384 columns. A larger file is not opened.
* If the picker cannot read the selected file, or the file is too large or invalid, the workbook is not opened and the current workbook is kept. The text of the message that appears on screen could not be verified from the MAUI Spreadsheet repository.
* The repository states that checks of the native file picker on real devices are still outstanding on Windows, Android, iOS, and Mac Catalyst. Test the workflow on each platform that you ship to.

### Open a workbook from code

To open a workbook without user interaction, use the `OpenAsync` method. See [Open methods](#open-methods-in-net-maui-spreadsheet).

### See also

* [Supported Excel versions](#supported-excel-versions-for-opening-files-in-net-maui-spreadsheet)
* [Open methods](#open-methods-in-net-maui-spreadsheet)
* [Save Excel files from the ribbon](./save-excel-files#save-excel-files-from-the-ribbon-in-net-maui-spreadsheet)
* [Getting started](./getting-started)

## Open methods in .NET MAUI Spreadsheet

Users open workbooks from the ribbon, as described in [Open Excel files from the ribbon](#open-excel-files-from-the-ribbon-in-net-maui-spreadsheet). To open a workbook from code, use the `OpenAsync` method of `SfSpreadsheet`. The method has three public overloads. Each overload returns a `Task<SpreadsheetOperationResult>` and replaces the loaded workbook when it succeeds.

All types on this page are in the `Syncfusion.Maui.Spreadsheet` namespace.

### OpenAsync overloads

#### Open from a stream

```csharp
public async Task<SpreadsheetOperationResult> OpenAsync(
    Stream stream,
    string fileName,
    CancellationToken cancellationToken = default)
```

| Parameter | Description |
| --- | --- |
| `stream` | A readable stream that contains the workbook bytes. The caller keeps ownership of the stream. |
| `fileName` | A file name whose extension identifies the format. The supported extensions are `.xlsx` and `.csv`. Only the extension is used. |
| `cancellationToken` | A token that cancels the operation. |

The method throws an `ArgumentNullException` when `stream` or `fileName` is `null`. It throws an `ArgumentException` when the stream is not readable or the extension is not recognized. It throws an `OperationCanceledException` when the caller cancels.

A file name with the `.xls` or `.xlsm` extension returns the `FEATURE_DISABLED` result code. A file name with the `.xlsb` extension returns the `UnsupportedFileType` result code.

#### Open from a path or URL

```csharp
public async Task<SpreadsheetOperationResult> OpenAsync(
    string filePath,
    CancellationToken cancellationToken = default)
```

| Parameter | Description |
| --- | --- |
| `filePath` | A file in the application's private data directory, or a direct HTTPS URL to a workbook file. |
| `cancellationToken` | A token that cancels file access, download, or open. |

The path must be a direct child of `FileSystem.AppDataDirectory`. The method throws an `ArgumentException` for a path outside that directory, for an `http://` URL, or for an unsupported extension. It throws a `FileNotFoundException` when the file does not exist.

#### Open from a URI

```csharp
public Task<SpreadsheetOperationResult> OpenAsync(
    Uri documentUri,
    CancellationToken cancellationToken = default)
```

| Parameter | Description |
| --- | --- |
| `documentUri` | A direct HTTPS URL to an `.xlsx` or `.csv` file. |
| `cancellationToken` | A token that cancels the download or open operation. |

The method throws an `ArgumentNullException` when `documentUri` is `null`, and an `ArgumentException` when the URI is not an absolute HTTPS URL or contains user information. The download is limited to 10 MiB. The method follows up to five HTTPS redirects and rejects redirects to HTTP.

### Result values

Every overload returns a `SpreadsheetOperationResult`.

| Member | Description |
| --- | --- |
| `Succeeded` | `true` when the workbook was opened. |
| `Code` | A stable failure code, or `null` on success. |
| `Message` | A safe message that contains no workbook content. |
| `RequestId` | The operation or request identifier. |

The open methods return these failure codes.

| Code | Meaning |
| --- | --- |
| `FileTooLarge` | The workbook is larger than 10 MiB. |
| `UnsupportedFileType` | The file is `.xlsb`, or an online document has an unrecognized extension. |
| `FEATURE_DISABLED` | The file is `.xls` or `.xlsm`. Only `.xlsx` and `.csv` workbooks can be opened. |
| `NotReady` | The host is not available, or the workbook is still loading. |
| `InvalidWorkbook` | The data is missing, invalid, or cannot be opened. |
| `OpenFailed` | A local read or an online download failed. |
| `Disposed` | The control has been disposed. |

A failed open does not change the current workbook.

### Supported scenarios

| Scenario | Overload |
| --- | --- |
| Open a file that the user picked with `FilePicker` | `OpenAsync(Stream, string, CancellationToken)` |
| Open a file packaged with the application | `OpenAsync(Stream, string, CancellationToken)` with `FileSystem.OpenAppPackageFileAsync` |
| Open a file saved in `FileSystem.AppDataDirectory` | `OpenAsync(string, CancellationToken)` |
| Open a workbook from an HTTPS link | `OpenAsync(Uri, CancellationToken)` or `OpenAsync(string, CancellationToken)` |
| Open a workbook before the control is initialized | Any overload. The file is passed to the control during start-up. |

### Example: open a file that the user picks

The following sample uses the .NET MAUI `FilePicker` and opens the chosen file from a stream.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetOpenSample.MainPage">
    <Grid RowDefinitions="Auto,*" Padding="8" RowSpacing="8">
        <Button Text="Open workbook" Clicked="OpenWorkbook_Clicked" />
        <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" Grid.Row="1" />
    </Grid>
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.Spreadsheet;

namespace SpreadsheetOpenSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private async void OpenWorkbook_Clicked(object? sender, EventArgs e)
    {
        FileResult? file = await FilePicker.Default.PickAsync();
        if (file is null)
        {
            return;
        }

        try
        {
            using Stream stream = await file.OpenReadAsync();
            SpreadsheetOperationResult result = await Spreadsheet.OpenAsync(stream, file.FileName);

            if (!result.Succeeded)
            {
                await DisplayAlert("Open failed", $"{result.Code}: {result.Message}", "OK");
            }
        }
        catch (ArgumentException ex)
        {
            // The file extension is not supported.
            await DisplayAlert("Unsupported file", ex.Message, "OK");
        }
    }
}

{% endhighlight %}
{% endtabs %}

### Example: open a packaged workbook

Add a workbook named `GettingStarted.xlsx` to the `Resources/Raw` folder of the project.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetOpenSample.MainPage">
    <spreadsheet:SfSpreadsheet x:Name="Spreadsheet" />
</ContentPage>

{% endhighlight %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.Spreadsheet;

namespace SpreadsheetOpenSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        LoadPackagedWorkbook();
    }

    private async void LoadPackagedWorkbook()
    {
        using Stream stream = await FileSystem.OpenAppPackageFileAsync("GettingStarted.xlsx");
        SpreadsheetOperationResult result = await Spreadsheet.OpenAsync(stream, "GettingStarted.xlsx");

        if (!result.Succeeded)
        {
            await DisplayAlert("Open failed", $"{result.Code}: {result.Message}", "OK");
        }
    }
}

{% endhighlight %}
{% endtabs %}

### Example: open a workbook from a URL

Pass a direct HTTPS link to a supported workbook file. Replace the placeholder URL with a link that your application can reach.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

SpreadsheetOperationResult result = await Spreadsheet.OpenAsync(new Uri("https://example.com/files/Sample.xlsx"));

if (!result.Succeeded)
{
    await DisplayAlert("Open failed", $"{result.Code}: {result.Message}", "OK");
}

{% endhighlight %}
{% endtabs %}

### Best practices

* Check `SpreadsheetOperationResult.Succeeded` after every call. Use `Code` for program logic and show `Message` to the user.
* Use the `Stream` overload for files from a picker, a document provider, or a packaged asset. Use the `string` overload only for files that your application stores in `FileSystem.AppDataDirectory`.
* Keep workbooks under 10 MiB. Larger files return `FileTooLarge`.
* Use `.xlsx` or `.csv` files only. Convert `.xls`, `.xlsm`, and `.xlsb` workbooks to one of these formats before you open them.
* Expect a `.csv` file to open as a single worksheet named **Sheet1**.
* Pass a `CancellationToken` for downloads so that users can cancel a slow request.
* Dispose the stream after `OpenAsync` returns. The method does not close it.
* Handle `ArgumentException` for user-provided file names, because an unsupported extension throws instead of returning a result.

### Known documentation gaps

* `CreateWorkbookAsync(string json, ...)` and `ReplaceWorkbookAsync(string json, ...)` exist in the source. The repository does not describe the JSON format, so this guide does not cover them.

## Supported Excel versions for opening files in .NET MAUI Spreadsheet

This page lists the workbook formats that the [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) can open, the Excel versions that create those formats, and the known limitations.

### Supported workbook formats

| Format | Extension | Created by | Opened from the ribbon | Opened by `OpenAsync` |
| --- | --- | --- | --- | --- |
| Excel Workbook | `.xlsx` | Excel 2007 and later | Yes | Yes |
| Comma-Separated Values | `.csv` | Any application | Yes | Yes |

Both formats are read on the device. The Spreadsheet does not use a server or an open service.

> **Note:** The "Created by" column names the Excel versions that produce each format. It is not a tested compatibility matrix. The MAUI Spreadsheet repository does not list tested Excel versions, so compatibility with a specific Excel release could not be verified.

### Formats offered by the ribbon picker

The **Open** command in the **File** tab shows the same two types on every platform.

| Platform | Types shown |
| --- | --- |
| Windows | `.xlsx`, `.csv` |
| Android | `.xlsx`, `.csv` |
| iOS | `.xlsx`, `.csv` |
| Mac Catalyst | `.xlsx`, `.csv` |

See [Open Excel files from the ribbon](#open-excel-files-from-the-ribbon-in-net-maui-spreadsheet) for the workflow.

### Compatibility information

* **File size:** A workbook can be at most 10 MiB. Empty files and larger files are rejected.
* **CSV files:** A `.csv` file opens as one worksheet named **Sheet1**. The file can have at most 1,048,576 rows and 16,384 columns. Fields in double quotes, doubled quotes inside a field, and a leading byte order mark are handled. The repository does not describe how the Spreadsheet treats numbers, dates, or other delimiters in a `.csv` file, so that behavior could not be verified.
* **XLSX files:** The Spreadsheet reads `.xlsx` files with its built-in client path. The repository does not list the workbook features that an opened `.xlsx` file keeps, so that behavior could not be verified.

### Limitations

* The `.xls`, `.xlsm`, and `.xlsb` formats are not supported. In Excel, save the workbook as `.xlsx` or `.csv`, and then open it.
* `OpenAsync` returns the `FEATURE_DISABLED` result code for `.xls` and `.xlsm` files, and the `UnsupportedFileType` result code for `.xlsb` files. Any other extension throws an `ArgumentException`.
* The repository lists password-protected and damaged files as cases that still need live validation, so the behavior for those files could not be verified.
* The repository lists checks of the native file picker on real devices as outstanding for Windows, Android, iOS, and Mac Catalyst.

### See also

* [Open Excel files from the ribbon](#open-excel-files-from-the-ribbon-in-net-maui-spreadsheet)
* [Open methods](#open-methods-in-net-maui-spreadsheet)
* [Supported Excel versions for saving files](./save-excel-files#supported-excel-versions-for-saving-files-in-net-maui-spreadsheet)
