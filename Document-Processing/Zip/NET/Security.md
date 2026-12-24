---
title: Security in .NET Zip Library | Syncfusion
description: This section describes how to protect ZIP files with a password and remove the protection using the Syncfusion .NET Zip Library.
platform: document-processing
control: Zip
documentation: UG
---

# Security in .NET Zip Library

You can prevent unauthorized users from reading the files in a ZIP file by protecting it with a password. You can choose `AES128`, `AES192`, or `AES256` encryption.

N> Use `AES256` for sensitive data. File names remain visible in a protected ZIP file.

## Protect a ZIP file

The following code example shows how to protect a ZIP file with a password.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.AddFile("Template1.txt");
zipArchive.Protect("password", EncryptionAlgorithm.AES256);
zipArchive.Save("Protected.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.AddFile("Template1.txt");
zipArchive.Protect("password", EncryptionAlgorithm.AES256);
zipArchive.Save("Protected.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.AddFile("Template1.txt")
        zipArchive.Protect("password", EncryptionAlgorithm.AES256)
        zipArchive.Save("Protected.zip")
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to protect a ZIP file in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Protect%20ZIP%20File/.NET/Protect%20ZIP%20File).

N> To protect an existing ZIP file, open it with the `Open` method, access the `DataStream` of every item, and then call `Protect`.

## Remove the password

The following code example shows how to open a protected ZIP file and save it without a password.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Protected.zip", "password");
zipArchive.UnProtect();
zipArchive.Save("Unprotected.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Protected.zip", "password");
zipArchive.UnProtect();
zipArchive.Save("Unprotected.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.Open("Protected.zip", "password")
        zipArchive.UnProtect()
        zipArchive.Save("Unprotected.zip")
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

An example to remove the password from a ZIP file in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Unprotect%20ZIP%20File/.NET/Unprotect%20ZIP%20File).

## Use different passwords for each file

You can set a password for each file by passing it to `AddFile` or `AddItem`. If you do not call `Protect`, these files use the default encryption.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.AddFile("Template1.txt", "password1");
zipArchive.AddFile("Template2.txt", "password2");
zipArchive.Save("PerItem.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.AddFile("Template1.txt", "password1");
zipArchive.AddFile("Template2.txt", "password2");
zipArchive.Save("PerItem.zip");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.AddFile("Template1.txt", "password1")
        zipArchive.AddFile("Template2.txt", "password2")
        zipArchive.Save("PerItem.zip")
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

A complete working example to use different passwords for each file in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Protect%20Items%20Individually/.NET/Protect%20Items%20Individually).

## Open a ZIP file with different passwords

Handle the `OnZipArchiveItemPasswordNeeded` event to provide the password of each file. The following code example shows how to do this.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using System;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.OnZipArchiveItemPasswordNeeded += (sender, args) =>
{
    args.Password = args.FileName == "Template1.txt" ? "password1" : "password2";
};
zipArchive.Open("PerItem.zip");
foreach (ZipArchiveItem item in zipArchive.Items)
    Console.WriteLine($"{item.ItemName}: {item.DataStream.Length} bytes");
zipArchive.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using System;
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.OnZipArchiveItemPasswordNeeded += (sender, args) =>
{
    args.Password = args.FileName == "Template1.txt" ? "password1" : "password2";
};
zipArchive.Open("PerItem.zip");
foreach (ZipArchiveItem item in zipArchive.Items)
    Console.WriteLine($"{item.ItemName}: {item.DataStream.Length} bytes");
zipArchive.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports System
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        AddHandler zipArchive.OnZipArchiveItemPasswordNeeded,
            Sub(sender, args)
                args.Password = If(args.FileName = "Template1.txt", "password1", "password2")
            End Sub
        zipArchive.Open("PerItem.zip")
        For Each item As ZipArchiveItem In zipArchive.Items
            Console.WriteLine($"{item.ItemName}: {item.DataStream.Length} bytes")
        Next
        zipArchive.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

An example to open a ZIP file with different passwords in C# is available on [this GitHub page](https://github.com/SyncfusionExamples/Zip-Examples/tree/master/Open%20Item%20Protected%20ZIP/.NET/Open%20Item%20Protected%20ZIP).
