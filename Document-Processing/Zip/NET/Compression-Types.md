---
title: Compression Types in .NET Zip Library | Syncfusion
description: This section describes the compression levels that you can choose while compressing streams using the Syncfusion .NET Zip Library.
platform: document-processing
control: Zip
documentation: UG
---

# Compression Types in .NET Zip Library

`CompressionLevel` applies to `CompressedStreamWriter`. It sets the balance between compression speed and output size.

| Value | Description |
|---|---|
| `NoCompression` | Stores the data without compressing it. |
| `BestSpeed` | Fastest compression, with the largest compressed output. |
| `BelowNormal` | Smaller output than `BestSpeed`. |
| `Normal` | A balance between speed and size. |
| `AboveNormal` | Smaller output than `Normal`. |
| `Best` | Smallest output. |

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.Compression;

byte[] data = File.ReadAllBytes("Template1.txt");
MemoryStream compressed = new MemoryStream();
//Pass the compression level to the writer.
CompressedStreamWriter writer = new CompressedStreamWriter(compressed, false, CompressionLevel.Best, false);
writer.Write(data, 0, data.Length, true);
writer.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using System.IO;
using Syncfusion.Compression;

byte[] data = File.ReadAllBytes("Template1.txt");
MemoryStream compressed = new MemoryStream();
//Pass the compression level to the writer.
CompressedStreamWriter writer = new CompressedStreamWriter(compressed, false, CompressionLevel.Best, false);
writer.Write(data, 0, data.Length, true);
writer.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System.IO
Imports Syncfusion.Compression

Module Program
    Sub Main()
        Dim data As Byte() = File.ReadAllBytes("Template1.txt")
        Dim compressed As New MemoryStream()
        Dim writer As New CompressedStreamWriter(compressed, False, CompressionLevel.Best, False)
        writer.Write(data, 0, data.Length, True)
        writer.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to set the compression level in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Compression%20Levels/.NET/Compression%20Levels).
