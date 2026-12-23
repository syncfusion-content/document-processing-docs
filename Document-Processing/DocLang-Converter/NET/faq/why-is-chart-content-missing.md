---
title: Why Chart Content Is Missing in DocLang Output in .NET | Syncfusion
description: Learn why charts in a converted PowerPoint or Word document have no data or image in the DocLang output of the Syncfusion® .NET DocLang Converter.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Why Is Chart Content Missing?

The DocLang Converter does not write chart data or a chart image. It writes a picture element of class `chart` for each chart.

- **PowerPoint:** the picture has the chart title as its caption.
- **Word:** the picture has the position of the chart only. It has no title.

To keep the visual appearance of a chart, save the document as a `.dclx` package with page images. The page image shows the chart as it appears on the page.
