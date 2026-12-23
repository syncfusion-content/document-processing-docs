---
title: About Syncfusion .NET DocLang Converter | Syncfusion
description: Learn how the Syncfusion® .NET DocLang Converter converts PowerPoint and Word documents to DocLang packages and DocLang XML.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# About Syncfusion .NET DocLang Converter

The Syncfusion<sup>®</sup> .NET DocLang Converter converts PowerPoint and Word documents to [DocLang](https://github.com/doclang-project/doclang/blob/main/spec.md). DocLang is a structured document format that describes each element of a document, such as a heading, a list, a table, or a picture, and the page and position where it appears. To inspect a converted document, open it in the [DocLang viewer](https://doclang.ai/viewer/).

Use the converter when an application needs a structured, page-aware model of an Office document, for example in search, retrieval, and AI pipelines.

## Conversion Workflow

The conversion has two steps:

1. **Convert the source document.**
Call `DocLangConverter.Convert` with a file path, a stream, or an open `IPresentation` or `WordDocument`. The method returns a `DocLangDocument`.

2. **Save the DocLang document.**
Call `DocLangDocument.Save` to write the document to a file or a stream in the `.dclx` or `.dclg` format. You can save the same document more than once.

```
PowerPoint / Word  --Convert-->  DocLangDocument  --Save-->  .dclx (package) or .dclg (XML)
```

## Key Features

- Convert [PowerPoint presentations](https://help.syncfusion.com/document-processing/doclang-converter/net/powerpoint-to-doclang-conversion) and [Word documents](https://help.syncfusion.com/document-processing/doclang-converter/net/word-to-doclang-conversion).
- Convert from a file path, a stream, or a document that is already open.
- Save as a `.dclx` package or as `.dclg` XML.
- Write the position of each element on a 1000 x 1000 grid for every page.
- Embed page images in the `.dclx` package.
- Convert speaker notes, headers, footers, and metadata.
- Turn each of these items on or off with the [conversion settings](https://help.syncfusion.com/document-processing/doclang-converter/net/getting-started#configure-the-conversion-settings).

## Supported Input Formats

<table>
<tr>
<th>Input</th>
<th>Extensions</th>
<th>Status</th>
</tr>
<tr>
<td>PowerPoint</td>
<td><code>.pptx</code></td>
<td>Supported</td>
</tr>
<tr>
<td>Word</td>
<td><code>.docx</code>, <code>.docm</code>, <code>.dotx</code>, <code>.dotm</code>, <code>.doc</code>, <code>.dot</code>, <code>.rtf</code>, <code>.html</code>, <code>.htm</code></td>
<td>Supported</td>
</tr>
<tr>
<td>PDF</td>
<td><code>.pdf</code></td>
<td>Not supported yet</td>
</tr>
<tr>
<td>Excel</td>
<td><code>.xlsx</code></td>
<td>Not supported yet</td>
</tr>
</table>

N> The `SourceFormat` enumeration contains the `Pdf` and `Excel` values. They are reserved for later releases and currently throw a `NotSupportedException`.

## Output Formats

<table>
<tr>
<th>Output</th>
<th>Extension</th>
<th>Contents</th>
</tr>
<tr>
<td>DocLang package</td>
<td><code>.dclx</code></td>
<td>An OPC (ZIP) container that holds <code>[Content_Types].xml</code>, <code>_rels/.rels</code>, <code>document.xml</code>, and the page images (<code>pages/N.png</code>) when page images are enabled.</td>
</tr>
<tr>
<td>DocLang XML</td>
<td><code>.dclg</code></td>
<td>The <code>document.xml</code> content only: UTF-8 without a byte order mark, indented, and without an XML declaration. A <code>.dclg</code> file does not store page images.</td>
</tr>
</table>

## Next Steps

- [Assemblies Required](https://help.syncfusion.com/document-processing/doclang-converter/net/assemblies-required)
- [NuGet Packages Required](https://help.syncfusion.com/document-processing/doclang-converter/net/nuget-packages-required)
- [Getting Started](https://help.syncfusion.com/document-processing/doclang-converter/net/getting-started)
