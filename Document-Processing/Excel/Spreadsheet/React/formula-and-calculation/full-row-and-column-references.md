---
layout: post
title: Full-Row and Full-Column References in React Spreadsheet | Syncfusion
description: Learn how to use full-row and full-column references in formulas, including different reference types in the Syncfusion React Spreadsheet.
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

The following sample uses version 36.1.32 and illustrative monthly revenue for a café's product categories. Its analysis uses `SUM`, `AVERAGE`, `MAX`, `MIN`, and `COUNT` with full-column references, and `SUM`, `AVERAGE`, and `MAX` with full-row references. It also totals multiple columns and multiple rows. The formulas are outside their referenced rows and columns to avoid circular references.

Try changing the January espresso revenue in `B3` from 5,480 to 6,000. The January revenue total changes from 29,670 to 30,190, and the espresso total changes from 23,800 to 24,320. To include another month, enter a numeric revenue value in `F3`. The full-row espresso total updates without changing its formula. Select a result cell to see its formula in the formula bar.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/full-row-column-reference-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/full-row-column-reference-cs1/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/full-row-column-reference-cs1" %}

The following image shows full-row and full-column references in formulas.

![Formula Full Row Column Reference](../images/spreadsheet-formula-full-range-row-column.png)