---
layout: post
title: Getting Started with .NET MAUI Spreadsheet | Syncfusion
description: Learn how to add the Syncfusion .NET MAUI Spreadsheet (SfSpreadsheet) control to an application, load a workbook, and run it.
platform: document-processing
control: Getting started
documentation: ug
---

# Getting Started with the .NET MAUI Spreadsheet

This section explains how to add the [.NET MAUI Spreadsheet](https://www.syncfusioninternal.com/spreadsheet-editor-sdk/maui-spreadsheet-editor) (`SfSpreadsheet`) to a .NET MAUI application and load an Excel workbook into it.

The Spreadsheet provides an Excel-like editing surface with a ribbon, a formula bar, and worksheet tabs. It supports formulas, formatting, sorting and filtering, images and charts, and worksheet and workbook protection.

## Prerequisites

Before you start, make sure the following are available on your machine:

- A .NET SDK that supports the `net10.0` or `net11.0` target frameworks.
- The .NET MAUI workload for the platforms you plan to run on.
- [Visual Studio 2022 or later](https://visualstudio.microsoft.com/downloads/) with the **.NET Multi-platform App UI development** workload, or another IDE that supports .NET MAUI.

For platform-specific setup, see [Install .NET MAUI](https://learn.microsoft.com/dotnet/maui/get-started/installation).

## Supported platforms

The Spreadsheet package targets the following frameworks and minimum operating system versions.

| Platform | Target frameworks | Minimum OS version |
| --- | --- | --- |
| Android | `net10.0-android`, `net11.0-android` | API level 24 |
| iOS | `net10.0-ios`, `net11.0-ios` | iOS 15.0 |
| Mac Catalyst | `net10.0-maccatalyst`, `net11.0-maccatalyst` | macOS (Mac Catalyst) 17.0 |
| Windows | `net10.0-windows10.0.19041.0`, `net11.0-windows10.0.19041.0` | Windows 10 version 1903 (build 18362) |

## Create a .NET MAUI application

**Step 1:** Create a new **.NET MAUI App** project in Visual Studio, or run the following command.

```bash
dotnet new maui -n SpreadsheetGettingStarted
```

**Step 2:** Open the project folder.

```bash
cd SpreadsheetGettingStarted
```

## Install the NuGet package

Add the [Syncfusion.Maui.Spreadsheet](https://www.nuget.org/packages/Syncfusion.Maui.Spreadsheet) package to the application.

{% tabs %}
{% highlight bash tabtitle=".NET CLI" %}

dotnet add package Syncfusion.Maui.Spreadsheet

{% endhighlight %}
{% highlight powershell tabtitle="Package Manager Console" %}

Install-Package Syncfusion.Maui.Spreadsheet

{% endhighlight %}
{% endtabs %}

Installing this package also installs the following dependency packages:

- `Microsoft.Maui.Controls`
- `Syncfusion.Maui.Core`
- `Syncfusion.Maui.Buttons`
- `Syncfusion.Maui.Inputs`
- `Syncfusion.Maui.ListView`
- `Syncfusion.Maui.Popup`
- `Syncfusion.Maui.Sliders`
- `Syncfusion.Maui.Ribbon`
- `Syncfusion.Maui.BottomSheet`

## Register the Syncfusion core handler

In `MauiProgram.cs`, import the `Syncfusion.Maui.Core.Hosting` namespace and call `ConfigureSyncfusionCore()` on the app builder.

{% tabs %}
{% highlight c# tabtitle="MauiProgram.cs" %}

using Syncfusion.Maui.Core.Hosting;

namespace SpreadsheetGettingStarted;

public static class MauiProgram
{
    public static MauiApp CreateMauiApp()
    {
        var builder = MauiApp.CreateBuilder();
        builder
            .UseMauiApp<App>()
            .ConfigureSyncfusionCore()
            .ConfigureFonts(fonts =>
            {
                fonts.AddFont("OpenSans-Regular.ttf", "OpenSansRegular");
                fonts.AddFont("OpenSans-Semibold.ttf", "OpenSansSemibold");
            });

        return builder.Build();
    }
}

{% endhighlight %}
{% endtabs %}

## Add the Spreadsheet control

The control is the `SfSpreadsheet` class in the `Syncfusion.Maui.Spreadsheet` namespace. Declare the XAML namespace and add the control to the page.

{% tabs %}
{% highlight xaml tabtitle="MainPage.xaml" %}

<?xml version="1.0" encoding="utf-8" ?>
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:spreadsheet="clr-namespace:Syncfusion.Maui.Spreadsheet;assembly=Syncfusion.Maui.Spreadsheet"
             x:Class="SpreadsheetGettingStarted.MainPage">
    <spreadsheet:SfSpreadsheet x:Name="Spreadsheet"
                               HorizontalOptions="Fill"
                               VerticalOptions="Fill" />
</ContentPage>

{% endhighlight %}
{% endtabs %}

The control starts its initialization automatically when it loads, so it shows a blank workbook without any extra code. You can also call the `InitializeAsync` method to start initialization yourself and check the result.

Verify that the Spreadsheet control is rendered correctly, as shown in the following image.

![Spreadsheet control rendered with an empty workbook](./images/maui-spreadsheet-empty-workload.png)

## Load an Excel workbook

To start with an existing workbook, add an `.xlsx` file to the project and open it with the `OpenAsync` method.

**Step 1:** Add a workbook named `GettingStarted.xlsx` to the `Resources/Raw` folder of the project. Files in this folder are packaged as `MauiAsset` items by the default .NET MAUI project template.

**Step 2:** Open the file when the page is created. Read the file through `FileSystem.OpenAppPackageFileAsync`, because packaged assets are not regular files on disk on Android.

{% tabs %}
{% highlight c# tabtitle="MainPage.xaml.cs" %}

using Syncfusion.Maui.Spreadsheet;

namespace SpreadsheetGettingStarted;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
        LoadWorkbook();
    }

    private async void LoadWorkbook()
    {
        using Stream fileStream = await FileSystem.OpenAppPackageFileAsync("GettingStarted.xlsx");
        SpreadsheetOperationResult result = await Spreadsheet.OpenAsync(fileStream, "GettingStarted.xlsx", CancellationToken.None);

        if (!result.Succeeded)
        {
            await DisplayAlert("Open failed", $"{result.Code}: {result.Message}", "OK");
        }
    }
}

{% endhighlight %}
{% endtabs %}

If you call `OpenAsync` before the control has initialized, the workbook is handed to the control as part of its start-up, so the control builds the workbook once instead of showing an empty sheet first.

For other ways to open a workbook, see [Open Excel files from the ribbon](./open-excel-files#open-excel-files-from-the-ribbon-in-net-maui-spreadsheet) and [Open methods](./open-excel-files#open-methods-in-net-maui-spreadsheet).

## Run the application

Select a target platform and run the application.

{% tabs %}
{% highlight bash tabtitle=".NET CLI" %}

dotnet build -t:Run -f net10.0-android

{% endhighlight %}
{% endtabs %}

Replace `net10.0-android` with the target framework for the platform you want to run, such as `net10.0-windows10.0.19041.0`, `net10.0-ios`, or `net10.0-maccatalyst`.

## Expected output

After the application starts, the Spreadsheet shows the ribbon, the formula bar, and the worksheets of the loaded workbook, as shown in the following image.

![Spreadsheet control showing the loaded workbook](./images/maui-spreadsheet-banner.png)

## Sample

A live sample for the Getting Started scenario will be available at the following link.

* [.NET MAUI Spreadsheet getting started sample](https://github.com/SyncfusionExamples/maui-spreadsheet-getting-started-sample)

## See also

* [Open Excel files from the ribbon](./open-excel-files#open-excel-files-from-the-ribbon-in-net-maui-spreadsheet)
* [Save Excel files from the ribbon](./save-excel-files#save-excel-files-from-the-ribbon-in-net-maui-spreadsheet)
* [Add a worksheet](./worksheet#add-a-worksheet-in-net-maui-spreadsheet)
* [.NET MAUI Spreadsheet on NuGet](https://www.nuget.org/packages/Syncfusion.Maui.Spreadsheet)
