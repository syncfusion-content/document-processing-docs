---
title: Why DocLang Output Differs Between Windows and Linux in .NET | Syncfusion
description: Learn why the DocLang output of the Syncfusion® .NET DocLang Converter can differ between Windows and Linux machines.
platform: document-processing
control: DocLangConverter
documentation: UG
---

# Why Does the Output Differ Between Windows and Linux?

Fonts decide where a Word document breaks its pages and where each element sits on a page. A machine that has different fonts lays the same file out differently, so the DocLang pages and element positions can differ.

The output is deterministic. The same input, the same settings, and the same fonts always produce the same bytes.

To get the same output on every machine:

- Install the fonts that your documents use on each machine, including Linux servers and containers.
- Refer to [Word to image font substitution](https://help.syncfusion.com/document-processing/word/conversions/word-to-image/net/font-substituion-word-to-image) to learn how DocIO replaces missing fonts.
