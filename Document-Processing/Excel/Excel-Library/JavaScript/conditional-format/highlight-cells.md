---
title: Highlight Cells in JavaScript Excel Library | Syncfusion
description: Highlight cell rules describe how the Syncfusion JavaScript Excel Library formats cells that meet a condition in Excel worksheets.
platform: document-processing
control: Excel
documentation: ug
---

# Highlight Cells in JavaScript Excel Library

Highlight cell rules apply a format to the cells that meet a condition. Using the library, you can **highlight cells by value, formula, text, blanks, errors, duplicates, and dates**.

## Cell Value Rule

A cell value rule compares cell values with one or more specified values. When a cell meets the selected condition, the specified formatting is applied.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';
import type {
  ConditionalFormatType,
  ConditionalFormatOperator,
} from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 10;
sheet.cell('A2').number = 50;
sheet.cell('A3').number = 90;

const rule = sheet.conditionalFormats.add('A1:A3');
const type: ConditionalFormatType = 'cellIs';
const operator: ConditionalFormatOperator = 'greaterThan';
rule.type = type;
rule.operator = operator;
rule.firstFormula = '40';
rule.format = {
  font: { bold: true, color: { rgb: 'FF9C0006' } },
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFC7CE' } },
};
rule.priority = 1;
rule.stopIfTrue = true;

// Save the workbook.
await workbook.save('CellValueRule.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 10;
sheet.cell('A2').number = 50;
sheet.cell('A3').number = 90;

const rule = sheet.conditionalFormats.add('A1:A3');
rule.type = 'cellIs';
rule.operator = 'greaterThan';
rule.firstFormula = '40';
rule.format = {
  font: { bold: true, color: { rgb: 'FF9C0006' } },
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFC7CE' } },
};
rule.priority = 1;
rule.stopIfTrue = true;

// Save the workbook.
await workbook.save('CellValueRule.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Cell Value Rule output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/cell-value-rule.png)

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Comparison Operators

A cell value rule supports the operators `equal`, `notEqual`, `lessThan`, `lessThanOrEqual`, `greaterThan`, `greaterThanOrEqual`, `between`, and `notBetween`. The `between` and `notBetween` operators need both `firstFormula` and `secondFormula`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

const between = sheet.conditionalFormats.add('A2:A20');
between.type = 'cellIs';
between.operator = 'between';
between.firstFormula = '10';
between.secondFormula = '50';
between.format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFC6EFCE' } },
};

const equal = sheet.conditionalFormats.add('B2:B20');
equal.type = 'cellIs';
equal.operator = 'equal';
equal.firstFormula = '"Closed"';
equal.format = {
  font: { italic: true, color: { rgb: 'FF7F7F7F' } },
};

// Save the workbook.
await workbook.save('ComparisonOperators.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

const between = sheet.conditionalFormats.add('A2:A20');
between.type = 'cellIs';
between.operator = 'between';
between.firstFormula = '10';
between.secondFormula = '50';
between.format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFC6EFCE' } },
};

const equal = sheet.conditionalFormats.add('B2:B20');
equal.type = 'cellIs';
equal.operator = 'equal';
equal.firstFormula = '"Closed"';
equal.format = {
  font: { italic: true, color: { rgb: 'FF7F7F7F' } },
};

// Save the workbook.
await workbook.save('ComparisonOperators.xlsx');
{% endhighlight %}
{% endtabs %}

## Formula Rule

A formula rule highlights cells when a formula evaluates to `TRUE`. Write the formula relative to the first cell of the range, as you would in Excel. This is useful for rules that depend on other cells, such as highlighting a whole row.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Shade every second row in A2:D20.
const banding = sheet.conditionalFormats.add('A2:D20');
banding.type = 'expression';
banding.firstFormula = 'MOD(ROW(),2)=0';
banding.format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFDDEBF7' } },
};

// Highlight the whole row when the status in column D is "Overdue".
const overdue = sheet.conditionalFormats.add('A2:D20');
overdue.type = 'expression';
overdue.firstFormula = '$D2="Overdue"';
overdue.format = {
  font: { bold: true, color: { rgb: 'FF9C0006' } },
};

// Save the workbook.
await workbook.save('FormulaRule.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Shade every second row in A2:D20.
const banding = sheet.conditionalFormats.add('A2:D20');
banding.type = 'expression';
banding.firstFormula = 'MOD(ROW(),2)=0';
banding.format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFDDEBF7' } },
};

// Highlight the whole row when the status in column D is "Overdue".
const overdue = sheet.conditionalFormats.add('A2:D20');
overdue.type = 'expression';
overdue.firstFormula = '$D2="Overdue"';
overdue.format = {
  font: { bold: true, color: { rgb: 'FF9C0006' } },
};

// Save the workbook.
await workbook.save('FormulaRule.xlsx');
{% endhighlight %}
{% endtabs %}

## Text Rules

Text rules highlight cells that contain, do not contain, begin with, or end with a given text. Set `type`, `operator`, and `text`, and also set the matching formula, because Excel evaluates the formula to decide which cells to format. Write the formula relative to the first cell of the range.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

const format = {
  font: { color: { rgb: 'FF9C0006' } },
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFC7CE' } },
};

// Contains
const contains = sheet.conditionalFormats.add('A2:A20');
contains.type = 'containsText';
contains.operator = 'containsText';
contains.text = 'Late';
contains.formulas = ['NOT(ISERROR(SEARCH("Late",A2)))'];
contains.format = format;

// Does not contain
const notContains = sheet.conditionalFormats.add('B2:B20');
notContains.type = 'notContainsText';
notContains.operator = 'notContains';
notContains.text = 'Late';
notContains.formulas = ['ISERROR(SEARCH("Late",B2))'];
notContains.format = format;

// Begins with
const begins = sheet.conditionalFormats.add('C2:C20');
begins.type = 'beginsWith';
begins.operator = 'beginsWith';
begins.text = 'INV';
begins.formulas = ['LEFT(C2,LEN("INV"))="INV"'];
begins.format = format;

// Ends with
const ends = sheet.conditionalFormats.add('D2:D20');
ends.type = 'endsWith';
ends.operator = 'endsWith';
ends.text = '-X';
ends.formulas = ['RIGHT(D2,LEN("-X"))="-X"'];
ends.format = format;

// Save the workbook.
await workbook.save('TextRules.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

const format = {
  font: { color: { rgb: 'FF9C0006' } },
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFC7CE' } },
};

// Contains
const contains = sheet.conditionalFormats.add('A2:A20');
contains.type = 'containsText';
contains.operator = 'containsText';
contains.text = 'Late';
contains.formulas = ['NOT(ISERROR(SEARCH("Late",A2)))'];
contains.format = format;

// Does not contain
const notContains = sheet.conditionalFormats.add('B2:B20');
notContains.type = 'notContainsText';
notContains.operator = 'notContains';
notContains.text = 'Late';
notContains.formulas = ['ISERROR(SEARCH("Late",B2))'];
notContains.format = format;

// Begins with
const begins = sheet.conditionalFormats.add('C2:C20');
begins.type = 'beginsWith';
begins.operator = 'beginsWith';
begins.text = 'INV';
begins.formulas = ['LEFT(C2,LEN("INV"))="INV"'];
begins.format = format;

// Ends with
const ends = sheet.conditionalFormats.add('D2:D20');
ends.type = 'endsWith';
ends.operator = 'endsWith';
ends.text = '-X';
ends.formulas = ['RIGHT(D2,LEN("-X"))="-X"'];
ends.format = format;

// Save the workbook.
await workbook.save('TextRules.xlsx');
{% endhighlight %}
{% endtabs %}

## Blank and Error Rules

Blank and error rules highlight empty cells, non-empty cells, cells with formula errors, or cells without errors. Set the matching formula so that Excel can evaluate the rule.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

const format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFEB9C' } },
};

// Blank cells
const blanks = sheet.conditionalFormats.add('A2:A20');
blanks.type = 'containsBlanks';
blanks.formulas = ['LEN(TRIM(A2))=0'];
blanks.format = format;

// Cells that are not blank
const notBlanks = sheet.conditionalFormats.add('B2:B20');
notBlanks.type = 'notContainsBlanks';
notBlanks.formulas = ['LEN(TRIM(B2))>0'];
notBlanks.format = format;

// Cells with errors
const errors = sheet.conditionalFormats.add('C2:C20');
errors.type = 'containsErrors';
errors.formulas = ['ISERROR(C2)'];
errors.format = format;

// Cells without errors
const noErrors = sheet.conditionalFormats.add('D2:D20');
noErrors.type = 'notContainsErrors';
noErrors.formulas = ['NOT(ISERROR(D2))'];
noErrors.format = format;

// Save the workbook.
await workbook.save('BlankAndErrorRules.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

const format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFEB9C' } },
};

// Blank cells
const blanks = sheet.conditionalFormats.add('A2:A20');
blanks.type = 'containsBlanks';
blanks.formulas = ['LEN(TRIM(A2))=0'];
blanks.format = format;

// Cells that are not blank
const notBlanks = sheet.conditionalFormats.add('B2:B20');
notBlanks.type = 'notContainsBlanks';
notBlanks.formulas = ['LEN(TRIM(B2))>0'];
notBlanks.format = format;

// Cells with errors
const errors = sheet.conditionalFormats.add('C2:C20');
errors.type = 'containsErrors';
errors.formulas = ['ISERROR(C2)'];
errors.format = format;

// Cells without errors
const noErrors = sheet.conditionalFormats.add('D2:D20');
noErrors.type = 'notContainsErrors';
noErrors.formulas = ['NOT(ISERROR(D2))'];
noErrors.format = format;

// Save the workbook.
await workbook.save('BlankAndErrorRules.xlsx');
{% endhighlight %}
{% endtabs %}

## Unique and Duplicate Values

Unique and duplicate rules highlight values that occur once or more than once in a range.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:B11
const data = [
  ['Unique', 'Duplicate'],
  [42, 20],
  [87, 45],
  [15, 20],
  [42, 80],
  [91, 35],
  [28, 60],
  [15, 45],
  [74, 95],
  [36, 10],
  [68, 80],
];
data.forEach((row, r) => {
  row.forEach((value, c) => {
    const cell = sheet.cell(r + 1, c + 1);
    if (typeof value === 'number') {
      cell.number = value;
    } else {
      cell.value = value;
    }
  });
});

const unique = sheet.conditionalFormats.add('A2:A20');
unique.type = 'uniqueValues';
unique.format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFC6EFCE' } },
};

const duplicate = sheet.conditionalFormats.add('B2:B20');
duplicate.type = 'duplicateValues';
duplicate.format = {
  font: { color: { rgb: 'FF9C0006' } },
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFC7CE' } },
};

// Save the workbook.
await workbook.save('UniqueAndDuplicateValues.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

// Sample data in A1:B11
const data = [
  ['Unique', 'Duplicate'],
  [42, 20],
  [87, 45],
  [15, 20],
  [42, 80],
  [91, 35],
  [28, 60],
  [15, 45],
  [74, 95],
  [36, 10],
  [68, 80],
];
data.forEach((row, r) => {
  row.forEach((value, c) => {
    const cell = sheet.cell(r + 1, c + 1);
    if (typeof value === 'number') {
      cell.number = value;
    } else {
      cell.value = value;
    }
  });
});

const unique = sheet.conditionalFormats.add('A2:A20');
unique.type = 'uniqueValues';
unique.format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFC6EFCE' } },
};

const duplicate = sheet.conditionalFormats.add('B2:B20');
duplicate.type = 'duplicateValues';
duplicate.format = {
  font: { color: { rgb: 'FF9C0006' } },
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFC7CE' } },
};

// Save the workbook.
await workbook.save('UniqueAndDuplicateValues.xlsx');
{% endhighlight %}
{% endtabs %}

The following screenshot shows the output in Microsoft Excel.

![Unique and Duplicate Values output in Microsoft Excel](/document-processing/excel/excel-library/javascript/output-images/unique-and-duplicate-values.png)

## Date Rules

A date rule highlights dates in a relative period, such as today or the last seven days. Set `type` to `timePeriod`, choose the period with `timePeriod`, and set the matching formula so that Excel can evaluate the rule. The cells must contain dates.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

const format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFEB9C' } },
};

// Dates in the last 7 days
const recent = sheet.conditionalFormats.add('A2:A20');
recent.type = 'timePeriod';
recent.timePeriod = 'last7Days';
recent.formulas = ['AND(TODAY()-FLOOR(A2,1)<=6,FLOOR(A2,1)<=TODAY())'];
recent.format = format;

// Dates in the current month
const month = sheet.conditionalFormats.add('B2:B20');
month.type = 'timePeriod';
month.timePeriod = 'thisMonth';
month.formulas = ['AND(MONTH(B2)=MONTH(TODAY()),YEAR(B2)=YEAR(TODAY()))'];
month.format = format;

// Save the workbook.
await workbook.save('DateRules.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

const format = {
  fill: { patternType: 'solid', fgColor: { rgb: 'FFFFEB9C' } },
};

// Dates in the last 7 days
const recent = sheet.conditionalFormats.add('A2:A20');
recent.type = 'timePeriod';
recent.timePeriod = 'last7Days';
recent.formulas = ['AND(TODAY()-FLOOR(A2,1)<=6,FLOOR(A2,1)<=TODAY())'];
recent.format = format;

// Dates in the current month
const month = sheet.conditionalFormats.add('B2:B20');
month.type = 'timePeriod';
month.timePeriod = 'thisMonth';
month.formulas = ['AND(MONTH(B2)=MONTH(TODAY()),YEAR(B2)=YEAR(TODAY()))'];
month.format = format;

// Save the workbook.
await workbook.save('DateRules.xlsx');
{% endhighlight %}
{% endtabs %}

The `timePeriod` property accepts `today`, `yesterday`, `tomorrow`, `last7Days`, `thisWeek`, `lastWeek`, `nextWeek`, `thisMonth`, `lastMonth`, and `nextMonth`.

## See Also

* [Conditional Formatting](/document-processing/excel/excel-library/javascript/conditional-formatting)
