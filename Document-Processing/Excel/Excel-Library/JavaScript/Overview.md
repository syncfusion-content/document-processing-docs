---
title: About Syncfusion JavaScript Excel Library | Syncfusion
description: Learn about the Syncfusion JavaScript Excel Library, including key capabilities, features, and supported platforms.
platform: document-processing
control: Excel
documentation: ug
---

# About Syncfusion JavaScript Excel Library

{% doccards %}

{% doccard text="Node.js" link="/document-processing/excel/excel-library/javascript/create-excel-document-node-js" icon="/document-processing/excel/excel-library/javascript/icons/Node.svg" %}

{% doccard text="JavaScript" link="/document-processing/excel/excel-library/javascript/create-excel-document-javascript" icon="/document-processing/excel/excel-library/javascript/icons/Javascript.svg" %}

{% doccard text="TypeScript" link="/document-processing/excel/excel-library/javascript/create-excel-document-typescript" icon="/document-processing/excel/excel-library/javascript/icons/TypeScript.svg" %}

{% doccard text="Angular" link="/document-processing/excel/excel-library/javascript/create-excel-document-angular" icon="/document-processing/excel/excel-library/javascript/icons/Angular.svg" %}

{% doccard text="React" link="/document-processing/excel/excel-library/javascript/create-excel-document-react" icon="/document-processing/excel/excel-library/javascript/icons/React.svg" %}

{% doccard text="Vue" link="/document-processing/excel/excel-library/javascript/create-excel-document-vue" icon="/document-processing/excel/excel-library/javascript/icons/Vue.svg" %}

{% enddoccards %}

The **JavaScript Excel Library** is a robust, feature-rich solution for creating, reading, and editing Microsoft Excel (.xlsx) workbooks programmatically. Built for both Node.js and browser environments, it provides a comprehensive workbook object model for precise manipulation of worksheets, cells, and data without requiring Microsoft Excel or COM dependencies.

The JavaScript Excel Library can be seamlessly integrated into React, Angular, JavaScript, Vue, and TypeScript applications to automate spreadsheet-processing workflows and accelerate productivity.

## Key Features

The following are the key features of the JavaScript Excel Library:

* [**Create workbooks from scratch**](create-and-open-excel-files): Create Excel workbooks programmatically using an intuitive object model for better control and maintainability.

* [**Open, modify, and save**](create-and-open-excel-files): Load existing XLSX files, update their content, and save the changes without requiring Microsoft Excel to be installed. [Export a worksheet to CSV](csv-export) with a custom delimiter.

* **Workbook and worksheet management**: Create and manage [worksheets](worksheets), [named ranges](named-ranges), built-in and [custom document properties](custom-properties), and frozen panes; show or hide rows and columns, set row heights and column widths, and read the used and selected ranges for efficient workbook organization.

* **Cell operations**: Work with [cell values](working-with-cells), including strings, numbers, dates, [formulas](formulas), and Boolean values. [Merge and unmerge cells](merge-cells), add [hyperlinks](hyperlinks), apply rich text formatting, and manage [comments](comments).

* **Formatting and visual elements**: Customize [cell styles](cell-formatting), apply [conditional formatting](conditional-formatting) with extended icon sets, and create or edit [text boxes, AutoShapes](shapes-and-text-boxes), and [images](images), including images placed inside cells.

* **Data analysis and reporting**: Create [tables](tables), [pivot tables](pivot-table), [charts](charts) in a wide range of types (including histogram, radar, contour, filled map, stock, and combination charts with secondary axes), and sparklines. Use [sorting and filtering](sort-and-filter), including custom conditions and date groups, to organize and analyze data effectively.

* **Data validation and protection**: Apply [data validation](data-validation) rules and [protect worksheets and workbooks](worksheet-and-workbook-protection) to maintain data integrity and security. Encrypt workbooks with a password (AES-256) and open password-protected workbooks.

* [**Interactive spreadsheet elements**](form-controls): Create and manage form controls to build interactive and user-friendly spreadsheet solutions.

* [**Page setup**](page-setup): Configure page layout options for printing worksheets.

## Compatible Microsoft Excel Versions

Workbooks created with the JavaScript Excel Library can be opened in the following Microsoft Excel versions:

* Microsoft Excel 2007
* Microsoft Excel 2010
* Microsoft Excel 2013
* Microsoft Excel 2016
* Microsoft Excel 2019
* Microsoft Excel 2021
* Microsoft 365

## Supported File Formats

* XLSX (create, open, modify, and save)
* CSV (export a worksheet; see [Excel to CSV Conversion](csv-export))

N> The library works with the Office Open XML (`.xlsx`) format. Binary formats such as XLS and XLSB are not supported.

## Licensing

A valid Syncfusion license is required to use the JavaScript Excel Library in commercial applications. A free community license is available for individuals and small businesses; trial licenses are available for evaluation.

* [Generate a license key](https://help.syncfusion.com/document-processing/licensing/overview)

If the license is not registered, the generated workbooks include a trial watermark and an evaluation warning sheet.

## See Also

* [Installation and Requirements](installation-and-requirements)
* [Getting Started](getting-started)
* [Workbooks](create-and-open-excel-files)
* [Cells](working-with-cells)
* [Known Exceptions](known-exceptions)
