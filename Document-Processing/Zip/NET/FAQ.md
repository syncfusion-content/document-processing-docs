---
title: FAQ Section in .NET Zip Library | Syncfusion
description: The FAQ section provides answers to common questions about creating, extracting, and protecting ZIP files.
platform: document-processing
control: Zip
documentation: UG
---

# FAQ Section in .NET Zip Library

The frequently asked questions in the Syncfusion<sup>&reg;</sup> .NET Zip Library are listed below.

* [How to choose the NuGet package for your application?](#how-to-choose-the-nuget-package-for-your-application)
* [How to work with ZIP files without Microsoft Office or external tools?](#how-to-work-with-zip-files-without-microsoft-office-or-external-tools)
* [How to zip a folder with its subfolders?](#how-to-zip-a-folder-with-its-subfolders)
* [How to extract all the files from a ZIP file?](#how-to-extract-all-the-files-from-a-zip-file)
* [How to choose an encryption algorithm?](#how-to-choose-an-encryption-algorithm)
* [How to set a different password for each file in a ZIP file?](#how-to-set-a-different-password-for-each-file-in-a-zip-file)
* [How to resolve the end of central directory record exception?](#how-to-resolve-the-end-of-central-directory-record-exception)
* [How to resolve the incorrect password exception?](#how-to-resolve-the-incorrect-password-exception)
* [How to resolve the unsupported compression method exception while reading a file?](#how-to-resolve-the-unsupported-compression-method-exception-while-reading-a-file)
* [How to resolve the wrong CRC value exception after protecting an existing ZIP file?](#how-to-resolve-the-wrong-crc-value-exception-after-protecting-an-existing-zip-file)

## How to choose the NuGet package for your application?

You can use the `Syncfusion.Compression.Net.Core` package in cross-platform applications and the `Syncfusion.Compression.Base` package in Windows desktop applications. For more details, refer to [NuGet Packages Required](NuGet-Packages-Required).

## How to work with ZIP files without Microsoft Office or external tools?

You do not need to install Microsoft Office or any external compression tool. The Zip library creates, reads, and edits ZIP files on its own.

## How to zip a folder with its subfolders?

You can zip a folder by adding each file with its path relative to that folder, which keeps the folder structure in the ZIP file. For a code example, refer to [Compress a folder with subfolders](Create-ZIP-Archive).

## How to extract all the files from a ZIP file?

You can extract all the files by saving each item of the ZIP file to an output folder. For a code example, refer to [Extract all items](Open-and-Extract).

## How to choose an encryption algorithm?

The Zip library supports `AES128`, `AES192`, `AES256`, and `ZipCrypto`. We recommend `AES256` for sensitive data. For more details, refer to [Security](Security).

## How to set a different password for each file in a ZIP file?

You can pass a password to the `AddFile` or `AddItem` method while adding each file. For a code example, refer to [Use different passwords for each file](Security).

## How to resolve the end of central directory record exception?

The exception message "Can't locate end of central directory record" appears when the file is not a ZIP file or is damaged. Make sure that you open a valid ZIP file.

## How to resolve the incorrect password exception?

The exception message "Password is Incorrect" appears when the password does not match the one used to protect the ZIP file. Pass the correct password to the `Open` method.

## How to resolve the unsupported compression method exception while reading a file?

This exception occurs when you open a password-protected ZIP file without a password. Use the `Open(fileName, password)` method to open it.

## How to resolve the wrong CRC value exception after protecting an existing ZIP file?

You can avoid this exception by reading every item before you call the `Protect` method. For a code example, refer to [Protect an existing ZIP file](Security).
