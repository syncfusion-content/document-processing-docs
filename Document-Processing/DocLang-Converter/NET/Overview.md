---
title: About Syncfusion .NET DocLang Converter | Syncfusion
description: Learn how the Syncfusion® .NET DocLang Converter converts PDF, Word, Excel, PowerPoint, and HTML documents to DocLang for search, retrieval, and AI workflows.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# About Syncfusion .NET DocLang Converter

The Syncfusion<sup>®</sup> .NET DocLang Converter converts PDF, Word, Excel, PowerPoint, and HTML documents into [DocLang](https://doclang.ai/), a structured format built for AI. It preserves the source document's headings, lists, tables, and images, and records where each element appears on the page, enabling AI models to work with both the content and the layout. To inspect a converted document, open it in the [DocLang viewer](https://doclang.ai/viewer/).

Use the converter when an application needs a structured, page-aware model of a document, for example in search, retrieval, and AI pipelines.

## DocLang Output Types

The converter saves a DocLang document in one of the following output types:

- **DocLang package (.dclx):** Contains the document XML, page images, and related assets in an OPC container.
- **DocLang XML (.dclg):** Contains the document content and structure in a standalone XML file.

## DocLang Conversion Workflow

The conversion consists of the following steps:

1. **Provide the source document.**
Provide a PDF, Word, Excel, PowerPoint, or HTML document as a file, a stream, or a document instance.

2. **Convert the source document.**
Call the `DocLangConverter.Convert` method with the file name, or with the stream and the `SourceFormat` of the document. The method returns a `DocLangDocument`.

3. **Save the DocLang document.**
Call the `DocLangDocument.Save` method to write the document in the `.dclx` or `.dclg` format.

## Key Features

- Converts [Word](/document-processing/doclang-converter/net/word-to-doclang-conversion), [PowerPoint](/document-processing/doclang-converter/net/powerpoint-to-doclang-conversion), [Excel](/document-processing/doclang-converter/net/excel-to-doclang-conversion), and [PDF](/document-processing/doclang-converter/net/pdf-to-doclang-conversion) documents to DocLang.
- Saves the result as a `.dclx` package or as `.dclg` XML.
- Preserves the structure of the source document, such as headings, lists, tables, and pictures.
- Supports conversion settings that vary by library and format.

## Supported File Formats

| Format | Extensions |
| --- | --- |
| PDF | `.pdf` |
| Word | `.docx`, `.docm`, `.dotx`, `.dotm`, `.doc`, `.dot`, `.rtf` |
| Excel | `.xlsx`, `.xlsm`, `.xltx`, `.xltm`, `.xls` |
| PowerPoint | `.pptx` |
| HTML | `.html`, `.htm` |

## Next Steps

- [Assemblies Required](/document-processing/doclang-converter/net/assemblies-required)
- NuGet Package Required
- [Getting Started](/document-processing/doclang-converter/net/getting-started)
