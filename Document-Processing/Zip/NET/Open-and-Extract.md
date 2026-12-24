---
title: Open and Extract ZIP Files in .NET Zip Library | Syncfusion
description: This section describes how to open a ZIP file, search its items, and extract them using the Syncfusion .NET Zip Library.
platform: document-processing
control: Zip
documentation: UG
---

# Open and Extract ZIP Files in .NET Zip Library

You can open an existing ZIP file from a file or stream, look for items, and extract them.

## List and search items

The following code example shows how to list the items in a ZIP file and search by name or pattern. `Find` returns the position of the item, or -1 when there is no match.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System;
using System.Text.RegularExpressions;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");
foreach (ZipArchiveItem item in zipArchive.Items)
    Console.WriteLine($"{item.ItemName}: {item.OriginalSize} -> {item.CompressedSize} bytes");

int byName = zipArchive.Find("Template1.txt");
int byPattern = zipArchive.Find(new Regex(@"\.txt$"));
Console.WriteLine($"{byName}, {byPattern}");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using System;
using System.Text.RegularExpressions;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");
foreach (ZipArchiveItem item in zipArchive.Items)
    Console.WriteLine($"{item.ItemName}: {item.OriginalSize} -> {item.CompressedSize} bytes");

int byName = zipArchive.Find("Template1.txt");
int byPattern = zipArchive.Find(new Regex(@"\.txt$"));
Console.WriteLine($"{byName}, {byPattern}");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System
Imports System.Text.RegularExpressions
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.Open("Input.zip")
        For Each item As ZipArchiveItem In zipArchive.Items
            Console.WriteLine($"{item.ItemName}: {item.OriginalSize} -> {item.CompressedSize} bytes")
        Next
        Dim byName As Integer = zipArchive.Find("Template1.txt")
        Dim byPattern As Integer = zipArchive.Find(New Regex("\.txt$"))
        Console.WriteLine($"{byName}, {byPattern}")
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to list and search the items in a ZIP file in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Open%20ZIP%20and%20List%20Items/.NET/Open%20ZIP%20and%20List%20Items).

## Extract one item

The following code example shows how to extract a single file.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");
ZipArchiveItem item = zipArchive["Template1.txt"];
item.DataStream.Position = 0;
using (FileStream file = File.Create("Extracted.txt"))
    item.DataStream.CopyTo(file);
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using System.IO;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");
ZipArchiveItem item = zipArchive["Template1.txt"];
item.DataStream.Position = 0;
using (FileStream file = File.Create("Extracted.txt"))
    item.DataStream.CopyTo(file);
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System.IO
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.Open("Input.zip")
        Dim item As ZipArchiveItem = zipArchive("Template1.txt")
        item.DataStream.Position = 0
        Using file As FileStream = System.IO.File.Create("Extracted.txt")
            item.DataStream.CopyTo(file)
        End Using
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to extract a single item in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Extract%20Single%20Item/.NET/Extract%20Single%20Item).

## Extract all items

To extract the whole ZIP file, save each item to the output folder as shown below.

W> A ZIP file from an unknown source can contain item names that point outside the output folder. Keep the path check in this example.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System;
using System.IO;
using Syncfusion.Compression.Zip;

string root = Path.GetFullPath("Extracted") + Path.DirectorySeparatorChar;
ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");
foreach (ZipArchiveItem item in zipArchive.Items)
{
    string target = Path.GetFullPath(Path.Combine(root, item.ItemName));
    if (!target.StartsWith(root, StringComparison.Ordinal))
        throw new IOException("Unsafe item name: " + item.ItemName);

    if (item.ItemName.EndsWith("/") || item.DataStream == null)
    {
        Directory.CreateDirectory(target);
        continue;
    }
    Directory.CreateDirectory(Path.GetDirectoryName(target));
    item.DataStream.Position = 0;
    using (FileStream file = File.Create(target))
        item.DataStream.CopyTo(file);
}
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using System;
using System.IO;
using Syncfusion.Compression.Zip;

string root = Path.GetFullPath("Extracted") + Path.DirectorySeparatorChar;
ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");
foreach (ZipArchiveItem item in zipArchive.Items)
{
    string target = Path.GetFullPath(Path.Combine(root, item.ItemName));
    if (!target.StartsWith(root, StringComparison.Ordinal))
        throw new IOException("Unsafe item name: " + item.ItemName);

    if (item.ItemName.EndsWith("/") || item.DataStream == null)
    {
        Directory.CreateDirectory(target);
        continue;
    }
    Directory.CreateDirectory(Path.GetDirectoryName(target));
    item.DataStream.Position = 0;
    using (FileStream file = File.Create(target))
        item.DataStream.CopyTo(file);
}
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System
Imports System.IO
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim root As String = Path.GetFullPath("Extracted") & Path.DirectorySeparatorChar
        Dim zipArchive As New ZipArchive()
        zipArchive.Open("Input.zip")
        For Each item As ZipArchiveItem In zipArchive.Items
            Dim target As String = Path.GetFullPath(Path.Combine(root, item.ItemName))
            If Not target.StartsWith(root, StringComparison.Ordinal) Then
                Throw New IOException("Unsafe item name: " & item.ItemName)
            End If
            If item.ItemName.EndsWith("/") OrElse item.DataStream Is Nothing Then
                Directory.CreateDirectory(target)
                Continue For
            End If
            Directory.CreateDirectory(Path.GetDirectoryName(target))
            item.DataStream.Position = 0
            Using file As FileStream = System.IO.File.Create(target)
                item.DataStream.CopyTo(file)
            End Using
        Next
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to extract all items in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Extract%20All%20Items/.NET/Extract%20All%20Items).
