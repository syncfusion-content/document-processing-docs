---
title: Convert DocLang Back to Word or PowerPoint in .NET | Syncfusion
description: Learn whether the Syncfusion® .NET DocLang Converter can convert a DocLang document back to Word or PowerPoint.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Can I Convert DocLang Back to Word or PowerPoint?

No. The DocLang Converter converts PowerPoint and Word documents to DocLang only. It does not convert DocLang back to Office formats.

The `DocLangDocument` class has no public members for reading or editing its content. You get it from the `Convert` method and save it as a `.dclx` package or a `.dclg` file.
