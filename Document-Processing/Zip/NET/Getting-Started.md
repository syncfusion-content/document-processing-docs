---
title: Create ZIP Files in C# and VB.NET using Zip Library | Syncfusion
description: Learn how to create a ZIP file in C# and VB.NET with a few lines of code using the Syncfusion .NET Zip Library.
platform: document-processing
control: Zip
documentation: UG
---

# Create a ZIP File in C# and VB.NET

You can create a ZIP file with a few lines of code. Follow these steps in a console application.

1. Create a .NET console application.
2. Install the [Syncfusion.Compression.Net.Core](https://www.nuget.org/packages/Syncfusion.Compression.Net.Core) NuGet package.

```
dotnet add package Syncfusion.Compression.Net.Core
```

3. Include the following namespace and code in `Program.cs` to create a ZIP file from a file in your application.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.Compression.Zip;

//Initialize ZipArchive.
ZipArchive zipArchive = new ZipArchive();
//Add a file to the archive.
zipArchive.AddFile("Template1.txt");
//Save and close the archive.
zipArchive.Save("Output.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using Syncfusion.Compression.Zip;

//Initialize ZipArchive.
ZipArchive zipArchive = new ZipArchive();
//Add a file to the archive.
zipArchive.AddFile("Template1.txt");
//Save and close the archive.
zipArchive.Save("Output.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.AddFile("Template1.txt")
        zipArchive.Save("Output.zip")
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to create a ZIP file in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Getting%20Started/Console/.NET/Create%20ZIP%20File).

When you run the program, `Output.zip` is created in the output folder.
