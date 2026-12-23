---
title: Compression Library FAQ | Syncfusion
description: Frequently asked questions about the Syncfusion .NET Compression library.
platform: document-processing
control: Compression
documentation: UG
---

# Frequently Asked Questions About .NET Compression Library

## Which NuGet package should I install?

Install `Syncfusion.Compression.Net.Core` for cross-platform applications and `Syncfusion.Compression.Base` for Windows desktop applications. See [NuGet packages required](NuGet-Packages-Required).

## Do I need Microsoft Office or an external tool to work with ZIP files?

No. The library reads and writes ZIP archives by itself.

## How do I zip a folder with its subfolders?

Add each file with its path relative to the folder. See [Compress a folder with subfolders](Create-ZIP-Archive).

## How do I extract all files from a ZIP archive?

Loop through the items and save each one, checking that the target path stays inside the output folder. See [Extract all items](Open-and-Extract).

## Which encryption algorithms can I use?

`AES128`, `AES192`, `AES256` and `ZipCrypto`. Use `AES256` for sensitive data. See [Security](Security).

## Can each file in an archive have its own password?

Yes. Pass a password to `AddFile` or `AddItem`. See [Security](Security).

## Why do I get "Can't locate end of central directory record"?

The file is not a ZIP archive or is damaged. Verify the source file.

## Why do I get "Password is Incorrect"?

The password passed to `Open` does not match the one used to protect the archive.

## Why do I get an "unsupported compression method" error while reading an item?

The item is password protected and the archive was opened without a password. Use `Open(fileName, password)`.

## Why do I get "Wrong Crc value" after protecting an existing archive?

Read every item before you call `Protect`. See [Protect an existing ZIP file](Security).
