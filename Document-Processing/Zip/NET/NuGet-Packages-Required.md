---
title: NuGet Packages Required for .NET Zip Library | Syncfusion
description: The NuGet packages section describes the packages required to use the Syncfusion .NET Zip Library in your applications.
platform: document-processing
control: Zip
documentation: UG
---

# NuGet Packages Required for .NET Zip Library

NuGet is one of the easiest ways to download and install the Zip library. Install the package that matches your application.

| Package | Use for | Target frameworks |
|---|---|---|
| [Syncfusion.Compression.Net.Core](https://www.nuget.org/packages/Syncfusion.Compression.Net.Core) | Cross-platform applications | .NET Standard 2.0, .NET 8.0, 9.0, 10.0, 11.0 |
| [Syncfusion.Compression.Base](https://www.nuget.org/packages/Syncfusion.Compression.Base) | Windows desktop applications (Windows Forms, WPF) | .NET Framework 4.6.2, .NET 8.0 to 11.0 (Windows) |

## Differences between the packages

Most of the code is the same for both packages. Note the following differences when you move code from one to the other.

| Member | Net.Core | Base |
|---|---|---|
| Attribute type used by `AddItem`, `UpdateItem` and `ExternalAttributes` | `Syncfusion.Compression.FileAttributes` | `System.IO.FileAttributes` |
| `ZipArchiveItem.Clone` | Available | Not available |
| `ZipArchive.AddDirectory` | Not available | Available |
| `ZipArchiveItem.OemCodePage` | Not available | Available |
