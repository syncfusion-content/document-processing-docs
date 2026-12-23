---
title: About Syncfusion .NET DocLang Converter | Syncfusion
description: Learn how the Syncfusion® .NET DocLang Converter converts Word, PowerPoint, Excel, and PDF documents to DocLang for search, retrieval, and AI workflows.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# About Syncfusion .NET DocLang Converter

The Syncfusion<sup>®</sup> .NET DocLang Converter converts Word, PowerPoint, Excel, and PDF documents to [DocLang](https://github.com/doclang-project/doclang/blob/main/spec.md). DocLang is a structured document format that describes each element of a document, such as a heading, a list, a table, or a picture, and the page and position where it appears. To inspect a converted document, open it in the [DocLang viewer](https://doclang.ai/viewer/).

Use the converter when an application needs a structured, page-aware model of a document, for example in search, retrieval, and AI pipelines.

## DocLang Conversion Workflow

The conversion consists of the following steps:

1. **Provide the source document.**
Provide a Word, PowerPoint, Excel, or PDF document as a file stream.

2. **Convert the source document.**
Call the `DocLangConverter.Convert` method with the stream and the `SourceFormat` of the document. The method returns a `DocLangDocument`.

3. **Save the DocLang document.**
Call the `DocLangDocument.Save` method to write the document in the `.dclx` or `.dclg` format.

## Key Features

- Converts [Word](https://help.syncfusion.com/document-processing/doclang-converter/net/word-to-doclang-conversion), [PowerPoint](https://help.syncfusion.com/document-processing/doclang-converter/net/powerpoint-to-doclang-conversion), [Excel](https://help.syncfusion.com/document-processing/doclang-converter/net/excel-to-doclang-conversion), and [PDF](https://help.syncfusion.com/document-processing/doclang-converter/net/pdf-to-doclang-conversion) documents to DocLang.
- Saves the result as a `.dclx` package or as `.dclg` XML.
- Preserves the structure of the source document, such as headings, lists, tables, and pictures.
- Writes the position of each element on a 1000 x 1000 grid for every page.
- Supports conversion settings for Word and PowerPoint documents.

## Supported File Formats

| Format | Extensions |
| --- | --- |
| Word | `.docx`, `.docm`, `.dotx`, `.dotm`, `.doc`, `.dot`, `.rtf`, `.html`, `.htm` |
| PowerPoint | `.ppt`, `.pptx`, `.pptm`, `.potx` |
| Excel | `.xlsx` |
| PDF | `.pdf` |

## Next Steps

- [Assemblies Required](https://help.syncfusion.com/document-processing/doclang-converter/net/assemblies-required)
- [NuGet Package Required](https://help.syncfusion.com/document-processing/doclang-converter/net/nuget-packages-required)
- [Getting Started](https://help.syncfusion.com/document-processing/doclang-converter/net/getting-started)
