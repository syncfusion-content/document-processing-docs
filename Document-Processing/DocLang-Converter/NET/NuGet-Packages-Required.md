---
title: NuGet Package Required for .NET DocLang Converter | Syncfusion
description: Learn about the NuGet package required to install and use the Syncfusion® .NET DocLang Converter in .NET applications.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# NuGet Package Required for .NET DocLang Converter

## Installing the DocLang Converter through NuGet

NuGet provides a convenient way to download and install the Syncfusion<sup>®</sup> .NET DocLang Converter. Install the following NuGet package in your application.

| Platform(s) | Package Name | Package Manager Console Command |
| --- | --- | --- |
| ASP.NET Core and Blazor | Syncfusion.DocLangConverter.Net.Core | Install-Package Syncfusion.DocLangConverter.Net.Core |
| .NET MAUI and WinUI | Syncfusion.DocLangConverter.Net | Install-Package Syncfusion.DocLangConverter.Net |
| Windows Forms | Syncfusion.DocLangConverter.WinForms | Install-Package Syncfusion.DocLangConverter.WinForms |
| WPF | Syncfusion.DocLangConverter.Wpf | Install-Package Syncfusion.DocLangConverter.Wpf |
| ASP.NET MVC | Syncfusion.DocLangConverter.AspNet.Mvc5 | Install-Package Syncfusion.DocLangConverter.AspNet.Mvc5 |

N> Syncfusion<sup>®</sup> components are available on [nuget.org](https://www.nuget.org/). If you reference Syncfusion<sup>®</sup> assemblies from a trial setup or from the NuGet feed, also add the `Syncfusion.Licensing` assembly reference and register a license key in your project. Refer to the [licensing overview](https://help.syncfusion.com/common/essential-studio/licensing/overview) for details.

## NuGet Package Installation and Uninstallation

To use Syncfusion<sup>®</sup> NuGet packages in your project, refer to the NuGet package [Installation](https://help.syncfusion.com/extension/syncfusion-nuget-packages/nuget-packages) and [Uninstallation](https://help.syncfusion.com/extension/syncfusion-nuget-packages/nuget-uninstallation-process#) sections.

You can install and uninstall the `Syncfusion.DocLangConverter.Net.Core` package by using the Package Manager Console. In Visual Studio, select **Tools > NuGet Package Manager > Package Manager Console**, and run the appropriate command.

### Install the NuGet Package

```powershell
Install-Package Syncfusion.DocLangConverter.Net.Core
```

### Uninstall the NuGet Package

```powershell
Uninstall-Package Syncfusion.DocLangConverter.Net.Core -RemoveDependencies
```

## Additional NuGet Packages Required for Linux

The converter renders page images with SkiaSharp. On Linux, SkiaSharp and HarfBuzzSharp need native libraries. Install the following packages in addition to the DocLang Converter package.

| Package Name | Package Manager Console Command |
| --- | --- |
| SkiaSharp.NativeAssets.Linux | Install-Package SkiaSharp.NativeAssets.Linux |
| HarfBuzzSharp.NativeAssets.Linux | Install-Package HarfBuzzSharp.NativeAssets.Linux |

Install the fonts that your documents use. Refer to [Why does the output differ between Windows and Linux?](https://help.syncfusion.com/document-processing/doclang-converter/net/faq/why-does-the-output-differ-between-windows-and-linux)
