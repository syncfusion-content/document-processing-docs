---
title: Why Content Is Missing After DocLang Conversion in .NET | Syncfusion
description: Learn why some content of a PowerPoint or Word document is missing after conversion with the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Why Did the Conversion Succeed but Some Content Is Missing?

The converter leaves out content that it cannot map to DocLang and continues the conversion. It does not throw an exception for that content.

Check the following causes:

- The content is not supported. Refer to the supported elements table for [Word](/document-processing/doclang-converter-library/net/word-to-doclang-conversion#supported-elements) and the [PowerPoint](/document-processing/doclang-converter-library/net/powerpoint-to-doclang-conversion) page. For example, the converter leaves out shapes without text, watermarks, and comments.
- A setting turns the content off. The `Presentation.IncludeSpeakerNotes`, `Presentation.IncludeFooter`, `Presentation.IncludeHiddenSlides`, and `Word.IncludeHeaderFooter` settings control speaker notes, headers, and footers. Refer to [Convert a Word file with settings](/document-processing/doclang-converter-library/net/word-to-doclang-conversion#convert-a-word-file-with-settings) and [Convert a PowerPoint file with settings](/document-processing/doclang-converter-library/net/powerpoint-to-doclang-conversion#convert-a-powerpoint-file-with-settings).
- The `IncludeLocations` setting is `false`, so no element has a location.
