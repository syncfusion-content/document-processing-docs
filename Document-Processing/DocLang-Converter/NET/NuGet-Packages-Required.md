---
title: NuGet Packages Required for .NET DocLang Converter | Syncfusion
description: Learn about the NuGet packages required to install and use the Syncfusion® .NET DocLang Converter across supported applications.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# NuGet Packages Required for .NET DocLang Converter

## Installing the DocLang Converter through NuGet

NuGet provides a convenient way to download and install the Syncfusion<sup>®</sup> .NET DocLang Converter. Install the package that matches your platform. Each package installs the Presentation, DocIO, and renderer packages that the converter depends on.

<table>
<tr>
<th>Platform(s)</th>
<th>Package Name</th>
<th>Package Manager Console Command</th>
</tr>
<tr>
<td>ASP.NET Core, Blazor, and Console applications (targeting .NET 8, .NET 10, .NET 11, or .NET Standard 2.0)</td>
<td>Syncfusion.DocLangConverter.Net.Core</td>
<td>Install-Package Syncfusion.DocLangConverter.Net.Core</td>
</tr>
<tr>
<td>.NET MAUI and WinUI</td>
<td>Syncfusion.DocLangConverter.NET</td>
<td>Install-Package Syncfusion.DocLangConverter.NET</td>
</tr>
<tr>
<td>Windows Forms, WPF, and Console applications (targeting .NET Framework 4.6.2 or later)</td>
<td>Syncfusion.DocLangConverter.Base</td>
<td>Install-Package Syncfusion.DocLangConverter.Base</td>
</tr>
<tr>
<td>ASP.NET MVC 5</td>
<td>Syncfusion.DocLangConverter.AspNet.Mvc5</td>
<td>Install-Package Syncfusion.DocLangConverter.AspNet.Mvc5</td>
</tr>
</table>

N> 1. Syncfusion<sup>&reg;</sup> components are available on <a href="https://www.nuget.org/" aria-label="Syncfusion nuget packages">nuget.org</a>.
N> 2. If you reference Syncfusion<sup>&reg;</sup> assemblies from a trial setup or from the NuGet feed, also add the "Syncfusion.Licensing" assembly reference and register a license key in your project. Refer to the [licensing overview](https://help.syncfusion.com/common/essential-studio/licensing/overview) for details. Without a license key, the output contains trial text: Word conversion adds a trial watermark text box, and PowerPoint page images show the trial banner.

To install or remove Syncfusion<sup>&reg;</sup> NuGet packages, refer to the NuGet package <a href="https://help.syncfusion.com/extension/syncfusion-nuget-packages/nuget-packages" aria-label="Nuget installation">installation</a> and <a href="https://help.syncfusion.com/extension/syncfusion-nuget-packages/nuget-uninstallation-process#" aria-label="Nuget uninstallation">uninstallation</a> sections.

## Additional NuGet Packages Required for Linux

The converter renders page images with SkiaSharp. On Linux, SkiaSharp and HarfBuzzSharp need native libraries. Install the following packages in addition to the DocLang Converter package. Use the versions that match the SkiaSharp version of your Syncfusion<sup>&reg;</sup> release.

<table>
<tr>
<th>Package Name</th>
<th>Package Manager Console Command</th>
</tr>
<tr>
<td>SkiaSharp.NativeAssets.Linux</td>
<td>Install-Package SkiaSharp.NativeAssets.Linux</td>
</tr>
<tr>
<td>HarfBuzzSharp.NativeAssets.Linux</td>
<td>Install-Package HarfBuzzSharp.NativeAssets.Linux</td>
</tr>
</table>

Keep the following points in mind when you run the converter on Linux or in a container:

- If a page cannot be rendered, the `.dclx` package is written without the image of that page, and the conversion still succeeds. When a page image is missing, check that the native packages are installed.
- Set the `IncludePageImages` setting to `false` when you do not need page images. The native libraries are not used in that case.
- Install the fonts that your documents use. Word page breaks and element positions depend on the available fonts. Refer to [Why does the output differ between Windows and Linux?](https://help.syncfusion.com/document-processing/doclang-converter/net/faq/why-does-the-output-differ-between-windows-and-linux)
