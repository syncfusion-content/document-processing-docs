---
title: Convert Many Files to DocLang in Parallel in .NET | Syncfusion
description: Learn how to convert many files in parallel with the Syncfusion® .NET DocLang Converter and keep the conversion fast.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Can I Convert Many Files in Parallel?

Yes, if each thread uses its own `DocLangConverter` instance. Do not share one instance between threads. Separate instances are independent.

Rendering page images is the main cost of a conversion. Set `IncludePageImages` to `false` when you save `.dclg` files, because that format stores no page images.

The following code snippet converts the presentations in a folder in parallel.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using System.Threading.Tasks;
using Syncfusion.DocLangConverter;

string[] files = Directory.GetFiles("Input", "*.pptx");
Parallel.ForEach(files, file =>
{
    // Create a new converter for each conversion. Do not share one instance across threads.
    DocLangConverter converter = new DocLangConverter();
    converter.Settings.IncludePageImages = false;
    converter.Convert(file).Save(Path.ChangeExtension(file, ".dclg"));
});

{% endhighlight %}
{% endtabs %}

For a web application, create one converter for each request. The following code snippet receives an uploaded file in ASP.NET Core and returns a `.dclx` package.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}

using System.IO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Syncfusion.DocLangConverter;

public class DocLangController : Controller
{
    [HttpPost]
    public IActionResult ConvertToDocLang(IFormFile file)
    {
        SourceFormat format = Path.GetExtension(file.FileName).ToLowerInvariant() == ".pptx"
            ? SourceFormat.PowerPoint
            : SourceFormat.Word;

        // One converter for each request: an instance is not safe for concurrent use.
        DocLangConverter converter = new DocLangConverter();
        using (Stream input = file.OpenReadStream())
        using (MemoryStream output = new MemoryStream())
        {
            DocLangDocument document = converter.Convert(input, format);
            document.Save(output, DocLangFormatType.Dclx);
            return File(output.ToArray(), "application/octet-stream", "Output.dclx");
        }
    }
}

{% endhighlight %}
{% endtabs %}
