---
layout: post
title: Save Methods in .NET MAUI Spreadsheet | Syncfusion
description: Learn about the SaveAsAsync API of the Syncfusion .NET MAUI Spreadsheet, including signatures, parameters, result codes, and best practices.
platform: document-processing
control: Spreadsheet
documentation: ug
---

# Save methods in .NET MAUI Spreadsheet

Users save workbooks from the ribbon, as described in [Save Excel files from the ribbon](./ui-save-from-ribbon). To save a workbook from code, use the `SaveAsAsync` method of `SfSpreadsheet`. The method has two public overloads. Both write the workbook in `.xlsx` format and return a `Task<SpreadsheetOperationResult>`.

All types on this page are in the `Syncfusion.Maui.Spreadsheet` namespace.

## SaveAsAsync overloads

### Save to a stream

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

### Save to a file path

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

## Result values

Both overloads return a `SpreadsheetOperationResult` with `Succeeded`, `Code`, `Message`, and `RequestId` members. The save methods return these failure codes.

| Code | Meaning |
| --- | --- |
| `NotInitialized` | The spreadsheet is not initialized yet. |
| `Disposed` | The control has been disposed. |
| `FileTooLarge` | The workbook is larger than 50 MiB. |
| `InvalidResponse` | The saved data was invalid. |
| `SaveFailed` | The export failed, or the stream or file could not be written. |

## Supported scenarios

| Scenario | Overload |
| --- | --- |
| Save to a file in the application's data folder | `SaveAsAsync(string, CancellationToken)` |
| Save to a stream that you manage, such as a `MemoryStream` | `SaveAsAsync(Stream, CancellationToken)` |
| Save to `.csv` | Not available through the API. Use the ribbon **Save As** command. |

## Example: save to a file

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

## Example: save to a stream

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

## Best practices

* Wait for `InitializeAsync` to succeed before you call a save method.
* Check `SpreadsheetOperationResult.Succeeded` after every call. Use `Code` for program logic and show `Message` to the user.
* Use the path overload for files that your application manages. It protects an existing file from a partial write.
* Use the stream overload when you upload the workbook, or when the destination is not a local file.
* Pass a `CancellationToken` so that users can cancel a long save.

## See also

* [Save Excel files from the ribbon](./ui-save-from-ribbon)
* [Supported Excel versions](./supported-excel-versions)
* [Open methods](../open-excel-files/open-methods)
* [Getting started](../getting-started)
