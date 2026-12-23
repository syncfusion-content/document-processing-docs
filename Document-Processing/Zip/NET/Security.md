---
title: Security in .NET Zip Library | Syncfusion
description: This section describes how to protect ZIP files with a password and remove the protection using the Syncfusion .NET Zip Library.
platform: document-processing
control: Zip
documentation: UG
---

# Security in .NET Zip Library

You can prevent unauthorized users from reading the files in a ZIP file by protecting it with a password. You can choose `AES128`, `AES192`, `AES256`, or `ZipCrypto` encryption.

N> Use `AES256` for sensitive data. Choose `ZipCrypto` only when older tools need to open the file, because it offers weak protection. File names remain visible in a protected ZIP file.

## Protect a ZIP file

The following code example shows how to protect a new ZIP file with a password.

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

## Protect an existing ZIP file

The following code example shows how to add a password to an existing ZIP file. Read every item before you call `Protect`, as shown, so that the protected file opens correctly.

{% tabs %}
{% highlight c# tabtitle="C# [Cross-platform]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");
//Load the content of every item before adding protection.
foreach (ZipArchiveItem item in zipArchive.Items)
{
    if (item.DataStream != null)
        item.DataStream.Position = 0;
}
zipArchive.Protect("password", EncryptionAlgorithm.AES256);
zipArchive.Save("Encrypted.zip");
zipArchive.Close();

//Verify that the protected archive can be read.
ZipArchive check = new ZipArchive();
check.Open("Encrypted.zip", "password");
foreach (ZipArchiveItem item in check.Items)
    System.Console.WriteLine($"{item.ItemName}: {item.DataStream.Length} bytes");
check.Close();
{% endhighlight %}
{% highlight c# tabtitle="C# [Windows-specific]" %}
using Syncfusion.Compression.Zip;

ZipArchive zipArchive = new ZipArchive();
zipArchive.Open("Input.zip");
//Load the content of every item before adding protection.
foreach (ZipArchiveItem item in zipArchive.Items)
{
    if (item.DataStream != null)
        item.DataStream.Position = 0;
}
zipArchive.Protect("password", EncryptionAlgorithm.AES256);
zipArchive.Save("Encrypted.zip");
zipArchive.Close();

//Verify that the protected archive can be read.
ZipArchive check = new ZipArchive();
check.Open("Encrypted.zip", "password");
foreach (ZipArchiveItem item in check.Items)
    System.Console.WriteLine($"{item.ItemName}: {item.DataStream.Length} bytes");
check.Close();
{% endhighlight %}
{% highlight vb.net tabtitle="VB.NET [Windows-specific]" %}
Imports Syncfusion.Compression.Zip

Module Program
    Sub Main()
        Dim zipArchive As New ZipArchive()
        zipArchive.Open("Input.zip")
        For Each item As ZipArchiveItem In zipArchive.Items
            If item.DataStream IsNot Nothing Then
                item.DataStream.Position = 0
            End If
        Next
        zipArchive.Protect("password", EncryptionAlgorithm.AES256)
        zipArchive.Save("Encrypted.zip")
        zipArchive.Close()

        Dim check As New ZipArchive()
        check.Open("Encrypted.zip", "password")
        For Each item As ZipArchiveItem In check.Items
            System.Console.WriteLine($"{item.ItemName}: {item.DataStream.Length} bytes")
        Next
        check.Close()
    End Sub
End Module
{% endhighlight %}
{% endtabs %}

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

## Use different passwords for each file

You can set a password for each file by passing it to `AddFile` or `AddItem`. If you do not call `Protect`, these files are encrypted with ZipCrypto.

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
