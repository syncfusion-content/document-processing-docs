---
title: Syncfusion DocLang Converter Overview | Syncfusion
description: Learn about the Syncfusion® DocLang Converter, which converts PowerPoint and Word documents to the DocLang format for search, retrieval, and AI workflows.
platform: document-processing
control: DocLangConverter
documentation: UG
---

> With the Essential Studio 2027 Volume 1 release, we will discontinue support for .NET 8.0 and .NET 9.0 in ASP.NET Core, Blazor, .NET MAUI, WinUI, WinForms, WPF, and Document Processing Libraries. Please plan to upgrade to .NET 10.0 or higher.

# Syncfusion DocLang Converter

The Syncfusion<sup>®</sup> DocLang Converter converts PowerPoint and Word documents to [DocLang](https://github.com/doclang-project/doclang/blob/main/spec.md), a structured, page-aware document format. The converter keeps the structure of the source document, such as headings, lists, tables, pictures, and the position of each element on its page.

The converted document can be used for search, retrieval, and AI pipelines that need to know what each element is and where it appears.

## Key Capabilities

- Converts PowerPoint (`.pptx`) and Word (`.docx`, `.docm`, `.dotx`, `.dotm`, `.doc`, `.dot`, `.rtf`, `.html`, `.htm`) documents to DocLang.
- Accepts a file path, a stream, or a document that is already open in the Syncfusion<sup>®</sup> Presentation or DocIO library.
- Saves the result as a DocLang package (`.dclx`) or as DocLang XML (`.dclg`).
- Writes the position of each element on a 1000 x 1000 grid for every page.
- Embeds page images in the `.dclx` package.
- Converts speaker notes, headers, footers, and document metadata.

## Conversion Workflow

The conversion has two steps. The `DocLangConverter.Convert` method reads the source document and returns a `DocLangDocument`. The `DocLangDocument.Save` method writes that document to a file or a stream.

```
PowerPoint / Word  --Convert-->  DocLangDocument  --Save-->  .dclx (package) or .dclg (XML)
```

Learn more in the [.NET DocLang Converter documentation](https://help.syncfusion.com/document-processing/doclang-converter/net/overview).
