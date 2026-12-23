---
title: Syncfusion DocLang Converter Overview | Syncfusion
description: Learn about the Syncfusion® DocLang Converter, which converts Word, PowerPoint, Excel, and PDF documents to the DocLang format for search, retrieval, and AI workflows.
platform: document-processing
control: DocLangConverter
documentation: UG
---

> With the Essential Studio 2027 Volume 1 release, we will discontinue support for .NET 8.0 and .NET 9.0 in ASP.NET Core, Blazor, .NET MAUI, WinUI, WinForms, WPF, and Document Processing Libraries. Please plan to upgrade to .NET 10.0 or higher.

# Syncfusion DocLang Converter

The Syncfusion<sup>®</sup> DocLang Converter converts Word, PowerPoint, Excel, and PDF documents to [DocLang](https://github.com/doclang-project/doclang/blob/main/spec.md), a structured, page-aware document format. The converter keeps the structure of the source document, such as headings, lists, tables, pictures, and the position of each element on its page.

The converted document can be used for search, retrieval, and AI pipelines that need to know what each element is and where it appears.

## Key Capabilities

- Converts Word (`.docx`, `.docm`, `.dotx`, `.dotm`, `.doc`, `.dot`, `.rtf`, `.html`, `.htm`), PowerPoint (`.pptx`), Excel (`.xlsx`), and PDF (`.pdf`) documents to DocLang.
- Saves the result as a DocLang package (`.dclx`) or as DocLang XML (`.dclg`).
- Writes the position of each element on a 1000 x 1000 grid for every page.
- Embeds page images in the `.dclx` package.


## Conversion Workflow

The conversion has two steps. The `DocLangConverter.Convert` method reads the source document and returns a `DocLangDocument`. The `DocLangDocument.Save` method writes that document to a file or a stream.

```
Word / PowerPoint / Excel / PDF  --Convert-->  DocLangDocument  --Save-->  .dclx (package) or .dclg (XML)
```

Learn more in the [.NET DocLang Converter documentation](https://help.syncfusion.com/document-processing/doclang-converter/net/overview).
