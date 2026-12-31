---
title: Syncfusion DocLang Converter Overview | Syncfusion
description: Learn about the Syncfusion® DocLang Converter, which converts PDF, Word, Excel, PowerPoint, and HTML documents to DocLang for search and AI workflows.
platform: document-processing
control: DocLangConverter
documentation: UG
---

> With the Essential Studio 2027 Volume 1 release, we will discontinue support for .NET 8.0 and .NET 9.0 in ASP.NET Core, Blazor, .NET MAUI, WinUI, WinForms, WPF, and Document Processing Libraries. Please plan to upgrade to .NET 10.0 or higher.

# Syncfusion DocLang Converter

The Syncfusion<sup>®</sup> DocLang Converter converts PDF, Word, Excel, PowerPoint, and HTML documents to [DocLang](https://doclang.ai/), a structured, page-aware document format. The converter keeps the structure of the source document, such as headings, lists, tables, pictures, and the position of each element on its page.

The converted document can be used for search, retrieval, and AI pipelines that need to know what each element is and where it appears.

## Key Capabilities

- Converts [PDF](/document-processing/doclang-converter/net/pdf-to-doclang-conversion) (`.pdf`), [Word](/document-processing/doclang-converter/net/word-to-doclang-conversion) (`.docx`, `.docm`, `.dotx`, `.dotm`, `.doc`, `.dot`, `.rtf`), [Excel](/document-processing/doclang-converter/net/excel-to-doclang-conversion) (`.xlsx`, `.xlsm`, `.xltx`, `.xltm`, `.xls`), [PowerPoint](/document-processing/doclang-converter/net/powerpoint-to-doclang-conversion) (`.pptx`), and [HTML](/document-processing/doclang-converter/net/html-to-doclang-conversion) (`.html`, `.htm`) documents to DocLang.
- Saves the result as a DocLang package (`.dclx`) or as DocLang XML (`.dclg`).
- Embeds page images in the `.dclx` package.


## Conversion Workflow

The conversion has two steps. The `DocLangConverter.Convert` method reads the source document and returns a `DocLangDocument`. The `DocLangDocument.Save` method writes that document to a file or a stream.

```
PDF / Word / Excel / PowerPoint / HTML  --Convert-->  DocLangDocument  --Save-->  .dclx (package) or .dclg (XML)
```

Learn more in the [.NET DocLang Converter documentation](/document-processing/doclang-converter/net/overview).
