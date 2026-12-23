---
title: Convert PowerPoint to DocLang in .NET | Syncfusion
description: Learn how to convert a PowerPoint presentation to DocLang using the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Convert PowerPoint to DocLang in .NET

## Overview

The Syncfusion<sup>®</sup> .NET DocLang Converter converts a PowerPoint presentation to a DocLang package (`.dclx`) or to DocLang XML (`.dclg`). The converter preserves the structure of each slide and the position of each element on the slide.

## Convert a PowerPoint File

The following code snippet converts a PowerPoint presentation to DocLang.

```csharp
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();

using (FileStream input = File.OpenRead("Input.pptx"))
using (MemoryStream output = new MemoryStream())
{
    DocLangDocument doclang = converter.Convert(input, SourceFormat.PowerPoint);
    doclang.Save(output, DocLangFormatType.Dclx);
}
```

N> If you want to save the document in DCLG format, use `DocLangFormatType.Dclg` and specify the `.dclg` file extension (for example, `output.dclg`). The rest of the code remains unchanged.

## Convert a PowerPoint File with Settings

The converter provides the following settings for PowerPoint presentations.

**IncludeSpeakerNotes**

Set this property to `false` to exclude the speaker notes during conversion.

```csharp
converter.Settings.Presentation.IncludeSpeakerNotes = false;
```

**IncludeHeaderFooter**

Set this property to `false` to exclude the header and footer content during conversion.

```csharp
converter.Settings.Presentation.IncludeHeaderFooter = false;
```

The following code snippet converts a PowerPoint presentation without the speaker notes and the header and footer content.

```csharp
using Syncfusion.DocLangConverter;

DocLangConverter converter = new DocLangConverter();

converter.Settings.Presentation.IncludeSpeakerNotes = false;
converter.Settings.Presentation.IncludeHeaderFooter = false;

using (FileStream input = File.OpenRead("Input.pptx"))
using (MemoryStream output = new MemoryStream())
{
    DocLangDocument doclang = converter.Convert(input, SourceFormat.PowerPoint);
    doclang.Save(output, DocLangFormatType.Dclx);
}
```
