---
layout: post
title: Open Methods in .NET MAUI Spreadsheet | Syncfusion
description: Learn about the OpenAsync API of the Syncfusion .NET MAUI Spreadsheet, including signatures, parameters, result codes, and best practices.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Open methods in .NET MAUI Spreadsheet

Users open workbooks from the ribbon, as described in [Open Excel files from the ribbon](./ui-open-from-ribbon). To open a workbook from code, use the `OpenAsync` method of `SfSpreadsheet`. The method has three public overloads. Each overload returns a `Task<SpreadsheetOperationResult>` and replaces the loaded workbook when it succeeds.

All types on this page are in the `Syncfusion.Maui.Spreadsheet` namespace.

## OpenAsync overloads

### Open from a stream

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

### Open from a path or URL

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

### Open from a URI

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

## Result values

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

## Supported scenarios

| Scenario | Overload |
| --- | --- |
| Open a file that the user picked with `FilePicker` | `OpenAsync(Stream, string, CancellationToken)` |
| Open a file packaged with the application | `OpenAsync(Stream, string, CancellationToken)` with `FileSystem.OpenAppPackageFileAsync` |
| Open a file saved in `FileSystem.AppDataDirectory` | `OpenAsync(string, CancellationToken)` |
| Open a workbook from an HTTPS link | `OpenAsync(Uri, CancellationToken)` or `OpenAsync(string, CancellationToken)` |
| Open a workbook before the control is initialized | Any overload. The file is passed to the control during start-up. |

## Example: open a file that the user picks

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

## Example: open a packaged workbook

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

## Example: open a workbook from a URL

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

## Best practices

* Check `SpreadsheetOperationResult.Succeeded` after every call. Use `Code` for program logic and show `Message` to the user.
* Use the `Stream` overload for files from a picker, a document provider, or a packaged asset. Use the `string` overload only for files that your application stores in `FileSystem.AppDataDirectory`.
* Keep workbooks under 10 MiB. Larger files return `FileTooLarge`.
* Use `.xlsx` or `.csv` files only. Convert `.xls`, `.xlsm`, and `.xlsb` workbooks to one of these formats before you open them.
* Expect a `.csv` file to open as a single worksheet named **Sheet1**.
* Pass a `CancellationToken` for downloads so that users can cancel a slow request.
* Dispose the stream after `OpenAsync` returns. The method does not close it.
* Handle `ArgumentException` for user-provided file names, because an unsupported extension throws instead of returning a result.

## Known documentation gaps

* `CreateWorkbookAsync(string json, ...)` and `ReplaceWorkbookAsync(string json, ...)` exist in the source. The repository does not describe the JSON format, so this guide does not cover them.

## See also

* [Open Excel files from the ribbon](./ui-open-from-ribbon)
* [Supported Excel versions](./supported-excel-versions)
* [Save methods](../save-excel-files/save-methods)
* [Getting started](../getting-started)
