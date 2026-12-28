---
title: Create ZIP Files in .NET Zip Library | Syncfusion
description: This section describes how to create ZIP files from files, streams, and folders using the Syncfusion .NET Zip Library.
platform: document-processing
control: Zip
documentation: UG
---

# Create ZIP Files in .NET Zip Library

You can create a ZIP file from files, streams, or an entire folder.

## Add files

The following code example shows how to add files to a ZIP file. Each file is stored with its file name, without the folder path.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.AddFile("Template1.txt");
zipArchive.AddFile("Template2.txt");
zipArchive.Save("Output.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.AddFile("Template1.txt");
zipArchive.AddFile("Template2.txt");
zipArchive.Save("Output.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.AddFile("Template1.txt")
        zipArchive.AddFile("Template2.txt")
        zipArchive.Save("Output.zip")
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to add files to a ZIP file in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Create%20ZIP%20from%20Files/.NET/Create%20ZIP%20from%20Files).

## Add a stream and save to a stream

You can add data from a stream and choose its name and folder inside the ZIP file. Set the third argument of `AddItem` to `true` to close the source stream along with the ZIP file. The following code example shows how to do this and save the ZIP file to a stream.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using System.Text;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
MemoryStream data = new MemoryStream(Encoding.UTF8.GetBytes("Hello World"));
zipArchive.AddItem("Reports/Summary.txt", data, true, Syncfusion.Compression.FileAttributes.Normal);

//Save to a stream. The second argument keeps the output stream open when false.
MemoryStream output = new MemoryStream();
zipArchive.Save(output, false);
zipArchive.Close();
output.Position = 0;
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using System.IO;
using System.Text;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
MemoryStream data = new MemoryStream(Encoding.UTF8.GetBytes("Hello World"));
zipArchive.AddItem("Reports/Summary.txt", data, true, System.IO.FileAttributes.Normal);

//Save to a stream. The second argument keeps the output stream open when false.
MemoryStream output = new MemoryStream();
zipArchive.Save(output, false);
zipArchive.Close();
output.Position = 0;
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System.IO
Imports System.Text
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        Dim data As New MemoryStream(Encoding.UTF8.GetBytes("Hello World"))
        zipArchive.AddItem("Reports/Summary.txt", data, True, System.IO.FileAttributes.Normal)

        Dim output As New MemoryStream()
        zipArchive.Save(output, False)
        zipArchive.Close()
        output.Position = 0
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to create a ZIP file from a stream in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Create%20ZIP%20from%20Stream/.NET/Create%20ZIP%20from%20Stream).

## Compress a folder with subfolders

The following code example shows how to compress a folder and keep its folder structure. Empty folders are not included.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.Compression.Zip;

string root = Path.GetFullPath("Input");
ZipArchive zipArchive = new ZipArchive();
foreach (string file in Directory.GetFiles(root, "*", SearchOption.AllDirectories))
{
    string name = file.Substring(root.Length + 1).Replace('\\', '/');
    zipArchive.AddItem(name, File.OpenRead(file), true, Syncfusion.Compression.FileAttributes.Normal);
}
zipArchive.Save("Output.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using System.IO;
using Syncfusion.Compression.Zip;

string root = Path.GetFullPath("Input");
ZipArchive zipArchive = new ZipArchive();
foreach (string file in Directory.GetFiles(root, "*", SearchOption.AllDirectories))
{
    string name = file.Substring(root.Length + 1).Replace('\\', '/');
    zipArchive.AddItem(name, File.OpenRead(file), true, System.IO.FileAttributes.Normal);
}
zipArchive.Save("Output.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System.IO
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim root As String = Path.GetFullPath("Input")
        Dim zipArchive As New ZipArchive()
        For Each filePath As String In Directory.GetFiles(root, "*", SearchOption.AllDirectories)
            Dim name As String = filePath.Substring(root.Length + 1).Replace("\"c, "/"c)
            zipArchive.AddItem(name, File.OpenRead(filePath), True, System.IO.FileAttributes.Normal)
        Next
        zipArchive.Save("Output.zip")
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to compress a folder with subfolders in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Create%20ZIP%20from%20Folder/.NET/Create%20ZIP%20from%20Folder).
