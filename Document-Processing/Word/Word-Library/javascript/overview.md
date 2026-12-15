---
layout: post
title: Overview of the Syncfusion JavaScript Word Document Processing Library
canonical_url: https://www.syncfusion.com/document-sdk/javascript-word-library
description: Learn about the JavaScript Word Document Processing Library, including its key capabilities, supported environments, and document processing features.
platform: document-processing
control: Word Library
documentation: ug
domainurl: ##DomainURL##
---

# About Syncfusion JavaScript Word Document Processing Library

The JavaScript Word Library is a high-performance, non-UI library written natively in JavaScript for creating, reading, modifying, and saving Microsoft Word documents in Node.js and browser-based applications. It enables developers to build document-processing features without requiring Microsoft Word or interop dependencies.

The library provides a document object model that lets you work with Word documents, sections, paragraphs, lists, tables, images, shapes, hyperlinks, fields, and content controls in a structured way. It is designed for JavaScript and TypeScript applications and can be used across modern web frameworks and server-side environments.

## Key features

The following are the key features of this JavaScript Word Library.

* [Create Word documents](/document-processing/word/word-library/javascript/getting-started) from scratch in [JavaScript](/document-processing/word/word-library/javascript/create-word-document-javascript), [TypeScript](/document-processing/word/word-library/javascript/create-word-document-typescript), [Node.js](/document-processing/word/word-library/javascript/create-word-document-node-js), [Angular](/document-processing/word/word-library/javascript/create-word-document-angular), [React](/document-processing/word/word-library/javascript/create-word-document-react), and [Vue](/document-processing/word/word-library/javascript/create-word-document-vue) applications.
* [Load and save](/document-processing/word/word-library/javascript/loading-and-saving-document) Word documents, and modify existing documents.
* [Iterate the document elements](/document-processing/word/word-library/javascript/working-with-word-document) to read and modify content.
* Work with [sections](/document-processing/word/word-library/javascript/working-with-sections): page setup, multiple columns, headers and footers, page numbers, page borders, and line numbers.
* Format [paragraphs](/document-processing/word/word-library/javascript/working-with-paragraph) and text.
* Create and format [lists](/document-processing/word/word-library/javascript/working-with-lists).
* Create, format, merge, and iterate [tables](/document-processing/word/word-library/javascript/working-with-tables), including nested tables.
* Insert and manage [images](/document-processing/word/word-library/javascript/working-with-images): replace, remove, format, rotate, caption, and add SVG images.
* Add, format, rotate, group, and ungroup [shapes](/document-processing/word/word-library/javascript/working-with-shapes).
* Create and modify [charts](/document-processing/word/word-library/javascript/working-with-charts), and format the [chart area](/document-processing/word/word-library/javascript/chart-area), [chart title](/document-processing/word/word-library/javascript/chart-title), [chart legend](/document-processing/word/word-library/javascript/chart-legend), and [plot area](/document-processing/word/word-library/javascript/chart-plot-area).
* Insert and extract [OLE objects](/document-processing/word/word-library/javascript/working-with-ole-objects).
* Insert [hyperlinks](/document-processing/word/word-library/javascript/working-with-hyperlinks) to web pages, email addresses, files, and bookmarks.
* Insert and navigate [bookmarks](/document-processing/word/word-library/javascript/working-with-bookmarks).
* Add, format, and update [fields](/document-processing/word/word-library/javascript/working-with-fields).
* Insert and edit [form fields](/document-processing/word/word-library/javascript/working-with-form-fields).
* Work with [content controls](/document-processing/word/word-library/javascript/working-with-content-controls), such as rich text, plain text, check box, date picker, and drop-down list.
* Add [comments](/document-processing/word/word-library/javascript/working-with-comments) to a document.
* Add [footnotes and endnotes](/document-processing/word/word-library/javascript/working-with-footnotes-and-endnotes).
* Add [text and picture watermarks](/document-processing/word/word-library/javascript/working-with-watermark).
* Add and modify [mathematical equations](/document-processing/word/word-library/javascript/working-with-mathematical-equation), and work with [LaTeX equations](/document-processing/word/word-library/javascript/working-with-latex).
* [Track changes](/document-processing/word/word-library/javascript/accepting-or-rejecting-track-changes): accept or reject changes, and read revision information.
* [Encrypt and decrypt](/document-processing/word/word-library/javascript/working-with-security) Word documents, and protect them from editing with editable ranges.
* Run [mail merge](/document-processing/word/word-library/javascript/mail-merge/simple-mail-merge) with [groups](/document-processing/word/word-library/javascript/mail-merge/mail-merge-for-group), [nested groups](/document-processing/word/word-library/javascript/mail-merge/mail-merge-for-nested-groups), [options](/document-processing/word/word-library/javascript/mail-merge/mail-merge-options), and [events](/document-processing/word/word-library/javascript/mail-merge/mail-merge-events).
* [Merge](/document-processing/word/word-library/javascript/word-document/merging-word-documents) and [split](/document-processing/word/word-library/javascript/word-document/working-with-split-word-documents) Word documents.
* [Convert](/document-processing/word/word-library/javascript/conversion) between [Word formats](/document-processing/word/word-library/javascript/word-file-formats) (DOCX, DOTX, DOCM, and DOTM), and import [HTML](/document-processing/word/word-library/javascript/html) into a Word document.
* [Convert Word documents to PDF](/document-processing/word/word-library/javascript/conversions/overview) in the browser.
* Process Word documents in Node.js and browser environments, from JavaScript or TypeScript.

## Common use cases

The JavaScript Word Library is useful for:

* Generating business documents, letters, and reports.
* Filling templates with data by using [mail merge](/document-processing/word/word-library/javascript/mail-merge/simple-mail-merge), [content controls](/document-processing/word/word-library/javascript/working-with-content-controls), and [bookmarks](/document-processing/word/word-library/javascript/working-with-bookmarks).
* Producing contracts and forms with [form fields](/document-processing/word/word-library/javascript/working-with-form-fields) and [document protection](/document-processing/word/word-library/javascript/working-with-security).
* Building reports with [tables](/document-processing/word/word-library/javascript/working-with-tables), [charts](/document-processing/word/word-library/javascript/working-with-charts), and [images](/document-processing/word/word-library/javascript/working-with-images).
* Reviewing documents with [comments](/document-processing/word/word-library/javascript/working-with-comments) and [track changes](/document-processing/word/word-library/javascript/accepting-or-rejecting-track-changes).
* [Merging](/document-processing/word/word-library/javascript/word-document/merging-word-documents) several documents into one file, or [splitting](/document-processing/word/word-library/javascript/word-document/working-with-split-word-documents) one document into parts.
* Publishing documents as PDF with [Word to PDF conversion](/document-processing/word/word-library/javascript/conversions/overview), or converting [HTML content](/document-processing/word/word-library/javascript/html) to Word.
* Creating technical and scientific documents with [equations](/document-processing/word/word-library/javascript/working-with-mathematical-equation) and [LaTeX](/document-processing/word/word-library/javascript/working-with-latex).
* Updating existing Word files programmatically.
* Building reusable document-processing features in enterprise applications.

## Document processing capabilities

The library supports common Word document tasks such as:

* Creating, opening, editing, and saving documents. See [Loading and saving](/document-processing/word/word-library/javascript/loading-and-saving-document).
* Formatting text, [paragraphs](/document-processing/word/word-library/javascript/working-with-paragraph), and [lists](/document-processing/word/word-library/javascript/working-with-lists).
* Setting page layout, [headers, footers, page numbers, and borders](/document-processing/word/word-library/javascript/working-with-sections).
* Building [tables](/document-processing/word/word-library/javascript/working-with-tables) with merged cells, repeating header rows, styles, and nested tables.
* Inserting and managing [images](/document-processing/word/word-library/javascript/working-with-images), [shapes](/document-processing/word/word-library/javascript/working-with-shapes), [charts](/document-processing/word/word-library/javascript/working-with-charts), and [OLE objects](/document-processing/word/word-library/javascript/working-with-ole-objects).
* Adding [hyperlinks](/document-processing/word/word-library/javascript/working-with-hyperlinks), [bookmarks](/document-processing/word/word-library/javascript/working-with-bookmarks), [fields](/document-processing/word/word-library/javascript/working-with-fields), [footnotes and endnotes](/document-processing/word/word-library/javascript/working-with-footnotes-and-endnotes), and [watermarks](/document-processing/word/word-library/javascript/working-with-watermark).
* Working with [form fields](/document-processing/word/word-library/javascript/working-with-form-fields) and [content controls](/document-processing/word/word-library/javascript/working-with-content-controls).
* Adding [comments](/document-processing/word/word-library/javascript/working-with-comments) and managing [track changes](/document-processing/word/word-library/javascript/accepting-or-rejecting-track-changes).
* Writing [mathematical equations](/document-processing/word/word-library/javascript/working-with-mathematical-equation) and [LaTeX](/document-processing/word/word-library/javascript/working-with-latex) content.
* Filling documents with data through [mail merge](/document-processing/word/word-library/javascript/mail-merge/simple-mail-merge).
* Securing documents with [encryption and editing restrictions](/document-processing/word/word-library/javascript/working-with-security).
* [Converting](/document-processing/word/word-library/javascript/conversion) between Word formats, importing HTML, and [exporting to PDF](/document-processing/word/word-library/javascript/conversions/overview).

See [Supported file formats](/document-processing/word/word-library/javascript/support-file-formats) for the full list of source and destination formats.

## Compatibility

The JavaScript Word Library is designed to work with Microsoft Word documents and preserves the document structure needed for reliable round-trip processing.

Supported Word document scenarios include:

* Creating new DOCX documents
* Opening existing DOCX documents
* Modifying and saving Word documents
* Working with documents that contain mixed content and formatting

## Licensing

A valid Syncfusion license is required to use the JavaScript Word Library in commercial applications. A free community license is available for individuals and small businesses; trial licenses are available for evaluation.

* [Generate a license key](https://help.syncfusion.com/document-processing/licensing/overview)

If the license is not registered, the generated Word documents include a watermark and an evaluation notice.
