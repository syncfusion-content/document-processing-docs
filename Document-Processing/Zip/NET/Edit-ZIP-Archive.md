---
title: Edit ZIP Files in .NET Zip Library | Syncfusion
description: This section describes how to add, update, remove, and merge items in ZIP files using the Syncfusion .NET Zip Library.
platform: document-processing
control: Zip
documentation: UG
---

# Edit ZIP Files in .NET Zip Library

You can change an existing ZIP file without extracting it.

## Add, update and remove items

The following code example shows how to update, remove, and add items in a ZIP file.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");

//Replace the content of an item.
zipArchive.UpdateItem("Template1.txt", Encoding.UTF8.GetBytes("Updated"));
//Remove one item by name.
zipArchive.RemoveItem("Template2.txt");
//Remove all items that match a pattern.
zipArchive.Remove(new Regex(@"\.log$"));
//Add a new item.
MemoryStream data = new MemoryStream(Encoding.UTF8.GetBytes("New item"));
zipArchive.AddItem("Notes.txt", data, true, Syncfusion.Compression.FileAttributes.Normal);

zipArchive.Save("Output.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using System.IO;
using System.Text;
using System.Text.RegularExpressions;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");

//Replace the content of an item.
zipArchive.UpdateItem("Template1.txt", Encoding.UTF8.GetBytes("Updated"));
//Remove one item by name.
zipArchive.RemoveItem("Template2.txt");
//Remove all items that match a pattern.
zipArchive.Remove(new Regex(@"\.log$"));
//Add a new item.
MemoryStream data = new MemoryStream(Encoding.UTF8.GetBytes("New item"));
zipArchive.AddItem("Notes.txt", data, true, System.IO.FileAttributes.Normal);

zipArchive.Save("Output.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System.IO
Imports System.Text
Imports System.Text.RegularExpressions
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.Open("Input.zip")
        zipArchive.UpdateItem("Template1.txt", Encoding.UTF8.GetBytes("Updated"))
        zipArchive.RemoveItem("Template2.txt")
        zipArchive.Remove(New Regex("\.log$"))
        Dim data As New MemoryStream(Encoding.UTF8.GetBytes("New item"))
        zipArchive.AddItem("Notes.txt", data, True, System.IO.FileAttributes.Normal)
        zipArchive.Save("Output.zip")
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to edit a ZIP file in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Edit%20ZIP%20Archive/.NET/Edit%20ZIP%20Archive).

## Merge two ZIP files

The following code example shows how to copy the items of one ZIP file into another. Items with the same name are skipped.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.Compression.Zip;

ZipArchive target = new ZipArchive();
target.Open("First.zip");
ZipArchive source = new ZipArchive();
source.Open("Second.zip");
foreach (ZipArchiveItem item in source.Items)
{
    //Skip names that already exist.
    if (target.Find(item.ItemName) < 0)
        target.AddItem(item.Clone());
}
target.Save("Merged.zip");
target.Close();
source.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using Syncfusion.Compression.Zip;

ZipArchive target = new ZipArchive();
target.Open("First.zip");
ZipArchive source = new ZipArchive();
source.Open("Second.zip");
foreach (ZipArchiveItem item in source.Items)
{
    //Skip names that already exist.
    if (target.Find(item.ItemName) < 0)
        target.AddItem(item);
}
target.Save("Merged.zip");
target.Close();
source.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim target As New ZipArchive()
        target.Open("First.zip")
        Dim source As New ZipArchive()
        source.Open("Second.zip")
        For Each item As ZipArchiveItem In source.Items
            If target.Find(item.ItemName) < 0 Then
                target.AddItem(item)
            End If
        Next
        target.Save("Merged.zip")
        target.Close()
        source.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to merge two ZIP files in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Merge%20ZIP%20Archives/.NET/Merge%20ZIP%20Archives).
