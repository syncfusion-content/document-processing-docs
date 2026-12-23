---
title: Get Started with .NET DocLang Converter in Console Application | Syncfusion
description: Learn how to create a .NET Console Application and convert a Word document to DocLang using the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Get Started with .NET DocLang Converter in a Console Application

The Syncfusion<sup>®</sup> .NET DocLang Converter converts Word, PowerPoint, Excel, and PDF documents to DocLang. This section explains how to create a .NET Console Application, install the required NuGet package, and convert a Word document.

## Prerequisites

- Visual Studio 2022 (17.0 or later) or Visual Studio Code.
- .NET 8.0 SDK or later.

## Create a Console Application

Step 1: Create a new **Console App** project targeting **.NET 8.0** or a later version.

Step 2: Install the [Syncfusion.DocLangConverter.Net.Core](https://www.nuget.org/packages/Syncfusion.DocLangConverter.Net.Core) NuGet package as a reference to your application from [NuGet.org](https://www.nuget.org/).

Step 3: Add the following namespace to the `Program.cs` file.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using Syncfusion.DocLangConverter;

{% endhighlight %}
{% endtabs %}

Step 4: Add the following code snippet to the `Program.cs` file to convert a Word document to DocLang.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

DocLangConverter converter = new DocLangConverter();

using (FileStream input = File.OpenRead("Input.docx"))
using (MemoryStream output = new MemoryStream())
{
    DocLangDocument doclang = converter.Convert(input, SourceFormat.Word);
    doclang.Save(output, DocLangFormatType.Dclx);

    File.WriteAllBytes("Output.dclx", output.ToArray());
}

{% endhighlight %}
{% endtabs %}

Step 5: Copy the `Input.docx` file to the output folder of the project, such as `bin/Debug/net8.0`.

## Run the Application

Build and run the application. You can also run the `dotnet run` command from the project folder.

The converted DocLang document is saved as `Output.dclx` in the output folder.

N> To save the document in DCLG format, use `DocLangFormatType.Dclg` and specify the `.dclg` file extension. Refer to the [Word to DocLang Conversion](https://help.syncfusion.com/document-processing/doclang-converter/net/word-to-doclang-conversion) page for more details.
