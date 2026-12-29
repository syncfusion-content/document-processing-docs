---
layout: post
title: Full-Row and Full-Column References in React Spreadsheet | Syncfusion
description: Learn how to use full-row and full-column references in formulas, including different reference types and automatic recalculation in the Syncfusion React Spreadsheet.
control: Formulas
platform: document-processing
documentation: ug
---

# Full-Row and Full-Column References in React Spreadsheet

The Spreadsheet component supports full-row and full-column references in formulas, allowing calculations across entire rows or columns without specifying individual cell ranges. These references simplify formula creation and support calculations involving dynamically updated spreadsheet data.

## Using full-row and full-column references in formulas

Full-row and full-column references can be used in various formula scenarios, including multiple row or column ranges, mixed cell references, cross-sheet references, absolute and relative references, and nested formulas.

The following examples demonstrate different ways to use these references:

| Reference type | Formula example | Description |
|----------------|-----------------|-------------|
| Full-column reference | `=SUM(A:A)` | Calculates the sum of numeric values in column A. |
| Full-row reference | `=SUM(1:1)` | Calculates the sum of numeric values in the first row. |
| Multiple-column reference | `=SUM(A:C)` | Calculates the sum of numeric values across columns A through C. |
| Multiple-row reference | `=SUM(1:3)` | Calculates the sum of numeric values across rows 1 through 3. |
| Mixed references | `=SUM(A:A,B1:B10)` | Calculates the sum using a full-column reference and a standard cell range. |
| Cross-sheet reference | `=SUM(Sheet2!A:A)` | Calculates the sum of numeric values in column A of Sheet2. |
| Absolute reference | `=SUM($A:$A)` | Uses an absolute column reference that remains fixed when copied. |
| Relative reference | `=SUM(A:A)` | Uses a relative column reference that adjusts when copied. |
| Nested formula | `=IF(SUM(A:A)>100,"High","Low")` | Uses a full-column reference within a nested formula. |

## Automatic recalculation

Formulas containing full-row and full-column references support automatic recalculation, similar to formulas using standard cell ranges. When values within the referenced rows or columns are added, modified, or removed, the dependent formulas are automatically recalculated to reflect the updated data.

For example, when `=SUM(A:A)` is used, modifying or adding numeric values in column A automatically updates the formula result without requiring manual changes to the referenced range.

The image demo shows how to use full-row and full-column references in formulas to perform calculations across entire rows or columns.

![Formula Full Row Column Reference](../images/spreadsheet-formula-full-range-row-column.png)