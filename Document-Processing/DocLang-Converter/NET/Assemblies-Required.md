---
title: Assemblies Required for .NET DocLang Converter | Syncfusion
description: Learn about the assemblies required to use the Syncfusion® .NET DocLang Converter in .NET applications.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Assemblies Required for .NET DocLang Converter

The following assemblies must be referenced in your application to convert PowerPoint and Word documents to DocLang. The converter also reads documents through the Presentation and DocIO libraries, and renders page images through their renderer libraries.

<table>
<thead>
<tr>
<th>Platform(s)</th>
<th>Assembly</th>
</tr>
</thead>
<tbody>
<tr>
<td>
Windows Forms, WPF, and ASP.NET MVC
</td>
<td>
Syncfusion.DocLangConverter.Base<br/>
Syncfusion.Presentation.Base<br/>
Syncfusion.PresentationRenderer.Base<br/>
Syncfusion.DocIO.Base<br/>
Syncfusion.DocIORenderer.Base<br/>
Syncfusion.Compression.Base<br/>
Syncfusion.OfficeChart.Base<br/>
Syncfusion.Pdf.Base<br/>
</td>
</tr>
<tr>
<td>
ASP.NET Core, Blazor, and Console applications (targeting .NET)
</td>
<td>
Syncfusion.DocLangConverter.Portable<br/>
Syncfusion.Presentation.Portable<br/>
Syncfusion.PresentationRenderer.Portable<br/>
Syncfusion.DocIO.Portable<br/>
Syncfusion.DocIORenderer.Portable<br/>
Syncfusion.Compression.Portable<br/>
Syncfusion.OfficeChart.Portable<br/>
Syncfusion.Pdf.Portable<br/>
Syncfusion.Pdf.Imaging.Portable<br/>
Syncfusion.MetafileRenderer.Portable<br/>
Syncfusion.SkiaSharpHelper.Portable<br/>
SkiaSharp
</td>
</tr>
</tbody>
</table>

N> 1. Using NuGet packages provides frequent bug fixes and simplifies package upgrades. NuGet installs these assemblies for you.
N> 2. Refer to [NuGet Packages Required](https://help.syncfusion.com/document-processing/doclang-converter/net/nuget-packages-required) for the NuGet package of each platform.
N> 3. To avoid the trial watermark when using NuGet packages, register the Syncfusion<sup>&reg;</sup> license key in your application. Refer to the [licensing overview](https://help.syncfusion.com/common/essential-studio/licensing/overview) for details.
