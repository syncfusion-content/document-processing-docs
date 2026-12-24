---
title: Get Started with .NET DocLang Converter in ASP.NET Core | Syncfusion
description: Learn how to create an ASP.NET Core application and convert an uploaded document to DocLang using the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Get Started with .NET DocLang Converter in ASP.NET Core

The Syncfusion<sup>®</sup> .NET DocLang Converter converts Word, PowerPoint, Excel, and PDF documents to DocLang. This section explains how to create an ASP.NET Core application, install the required NuGet package, upload a document, and download the converted DocLang file.

## Prerequisites

- Visual Studio 2022 (17.0 or later) or Visual Studio Code.
- .NET 8.0 SDK or later.
- A Word, PowerPoint, Excel, or PDF document.

## Create an ASP.NET Core Application

Step 1: Create a new **ASP.NET Core Web App (Model-View-Controller)** project targeting **.NET 8.0** or a later version.

Step 2: Install the `Syncfusion.DocLangConverter.Net.Core` NuGet package as a reference to your application. Refer to [NuGet Package Required](/document-processing/doclang-converter/net/nuget-packages-required) for more details.

Step 3: Add the following namespace to the `HomeController.cs` file.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

{% endhighlight %}
{% endtabs %}

Step 4: Open `Views/Home/Index.cshtml` and add the following form to upload a document.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}

@{
    ViewData["Title"] = "DocLang Converter";
}

<h1>DocLang Converter</h1>

<form asp-controller="Home" asp-action="ConvertToDocLang" method="post" enctype="multipart/form-data">
    <div>
        <label for="document">Select a document</label>
        <input id="document" name="document" type="file" accept=".docx,.pptx,.xlsx,.pdf" required />
    </div>
    <br />
    <button type="submit">Convert to DocLang</button>
</form>

{% endhighlight %}
{% endtabs %}

Step 5: Add the following `ConvertToDocLang` action to the `HomeController.cs` file.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

[HttpPost]
public IActionResult ConvertToDocLang(IFormFile document)
{
    if (document == null || document.Length == 0)
    {
        return BadRequest("Select a document to convert.");
    }

    SourceFormat sourceFormat;
    switch (Path.GetExtension(document.FileName).ToLowerInvariant())
    {
        case ".docx":
            sourceFormat = SourceFormat.Word;
            break;
        case ".pptx":
            sourceFormat = SourceFormat.PowerPoint;
            break;
        case ".xlsx":
            sourceFormat = SourceFormat.Excel;
            break;
        case ".pdf":
            sourceFormat = SourceFormat.Pdf;
            break;
        default:
            return BadRequest("The file format is not supported.");
    }

    DocLangConverter converter = new DocLangConverter();

    using (Stream input = document.OpenReadStream())
    {
        DocLangDocument doclang = converter.Convert(input, sourceFormat);
        MemoryStream output = new MemoryStream();
        doclang.Save(output, DocLangFormatType.Dclx);
        output.Position = 0;

        return File(output, "application/octet-stream", "Output.dclx");
    }
}

{% endhighlight %}
{% endtabs %}

## Run the Application

Build and run the application, select a document in the browser, and select **Convert to DocLang**. The converted `Output.dclx` file is downloaded.

N> To save the document in DCLG format, use `DocLangFormatType.Dclg` and specify the `.dclg` file name.
