---
title: Conditional Formatting in JavaScript Excel Library | Syncfusion
description: Add and configure conditional formatting rules, formulas, and differential formats with the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Conditional Formatting in JavaScript Excel Library

Conditional formatting applies visual styles when cell values meet a rule you define. Use it to highlight thresholds, trends, or exceptions across a selected range when the workbook opens in Excel. Using the library, you can **add, edit, and remove rules** for values, text, dates, duplicates, top and bottom items, color scales, data bars, and icon sets.

`ConditionalFormatType` and `ConditionalFormatOperator` are **string union types** (for example `'cellIs'`, `'greaterThan'`), not numeric enums. New rules start as a `cellIs` value-comparison rule. Use `firstFormula` / `secondFormula` (or the `formulas` array) for thresholds. Apply highlight styling through `format` (`DifferentialFormatInput`: font, fill, and border).

## Manage Rules

After rules are defined, you can review which ones apply to a cell, remove outdated rules, or clear the full set so formatting stays aligned with the current worksheet design.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

const rule = sheet.conditionalFormats.add('A1:A3');
rule.type = 'cellIs';
rule.operator = 'greaterThan';
rule.firstFormula = '40';

const count = sheet.conditionalFormats.count;
const first = sheet.conditionalFormats.item(0);
const covering = sheet.conditionalFormats.findByCell('A2');

sheet.conditionalFormats.remove(rule);

// Save the workbook.
await workbook.save('ManageRules.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

const rule = sheet.conditionalFormats.add('A1:A3');
rule.type = 'cellIs';
rule.operator = 'greaterThan';
rule.firstFormula = '40';

const count = sheet.conditionalFormats.count;
const first = sheet.conditionalFormats.item(0);
const covering = sheet.conditionalFormats.findByCell('A2');

sheet.conditionalFormats.remove(rule);

// Save the workbook.
await workbook.save('ManageRules.xlsx');
{% endhighlight %}
{% endtabs %}

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

N> Conditional format formulas are stored as text and are not evaluated by the library.

## Supported Rule Types

The `type` property selects the kind of rule. Each rule type is described in a topic of this section.

| Type | Highlights | Topic |
|---|---|---|
| `cellIs` | Cells that satisfy a comparison | [Cell Value Rule](/document-processing/excel/excel-library/javascript/conditional-format/highlight-cells#cell-value-rule), [Comparison Operators](/document-processing/excel/excel-library/javascript/conditional-format/highlight-cells#comparison-operators) |
| `expression` | Cells for which a formula returns `TRUE` | [Formula Rule](/document-processing/excel/excel-library/javascript/conditional-format/highlight-cells#formula-rule) |
| `containsText`, `notContainsText`, `beginsWith`, `endsWith` | Cells that match a text | [Text Rules](/document-processing/excel/excel-library/javascript/conditional-format/highlight-cells#text-rules) |
| `containsBlanks`, `notContainsBlanks`, `containsErrors`, `notContainsErrors` | Blank cells or cells with errors | [Blank and Error Rules](/document-processing/excel/excel-library/javascript/conditional-format/highlight-cells#blank-and-error-rules) |
| `top10` | The highest or lowest values | [Top and Bottom Rules](/document-processing/excel/excel-library/javascript/conditional-format/top-bottom#top-and-bottom-rules) |
| `aboveAverage` | Values above or below the average | [Above and Below Average](/document-processing/excel/excel-library/javascript/conditional-format/top-bottom#above-and-below-average) |
| `uniqueValues`, `duplicateValues` | Values that occur once or more than once | [Unique and Duplicate Values](/document-processing/excel/excel-library/javascript/conditional-format/highlight-cells#unique-and-duplicate-values) |
| `timePeriod` | Dates in a relative period | [Date Rules](/document-processing/excel/excel-library/javascript/conditional-format/highlight-cells#date-rules) |
| `colorScale` | A color gradient across the range | [Color Scale](/document-processing/excel/excel-library/javascript/conditional-format/color-scales) |
| `dataBar` | In-cell bars | [Data Bar](/document-processing/excel/excel-library/javascript/conditional-format/data-bars) |
| `iconSet` | Icons based on thresholds | [Icon Set](/document-processing/excel/excel-library/javascript/conditional-format/icon-sets) |

## See Also

* [Highlight Cells](/document-processing/excel/excel-library/javascript/conditional-format/highlight-cells)
* [Top and Bottom](/document-processing/excel/excel-library/javascript/conditional-format/top-bottom)
* [Color Scales](/document-processing/excel/excel-library/javascript/conditional-format/color-scales)
* [Data Bars](/document-processing/excel/excel-library/javascript/conditional-format/data-bars)
* [Icon Sets](/document-processing/excel/excel-library/javascript/conditional-format/icon-sets)
* [Cell Formatting](cell-formatting)
* [Data Validation](data-validation)
* [Charts](charts)
