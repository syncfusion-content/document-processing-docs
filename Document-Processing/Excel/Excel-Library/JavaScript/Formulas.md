---
title: Formulas in JavaScript Excel Library | Syncfusion
description: Store and clear Excel formulas on cells without calculation or evaluation using the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Formulas in JavaScript Excel Library

A formula is an expression that calculates a value from other cells, constants, and functions. Using the library, you can **set, read, and clear formulas, work with array formulas, and control how formulas are calculated**.

The library stores formula expressions on cells and never evaluates them. External links are not resolved. When you open a file in Microsoft Excel, Excel recalculates as usual.

## Set a Formula

A formula stores a calculation expression on a cell so Excel can evaluate it when the file opens. A leading equals sign is optional and is normalized when the expression is saved.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 10;
sheet.cell('A2').number = 20;
sheet.cell('A3').formula = 'SUM(A1:A2)';

// Save the workbook.
await workbook.save('SetAFormula.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 10;
sheet.cell('A2').number = 20;
sheet.cell('A3').formula = 'SUM(A1:A2)';

// Save the workbook.
await workbook.save('SetAFormula.xlsx');
{% endhighlight %}
{% endtabs %}

N> Setting `cell.value` clears any formula. Plain text that looks like a formula is never promoted to a formula when assigned through `value` or `text`.

N> The snippets on this page save the workbook with `await workbook.save('<file name>.xlsx')`, which requires Node.js. In a browser, call `workbook.save()` without arguments and download the returned bytes, as shown in [Getting started](https://help.syncfusion.com/document-processing/excel/excel-library/javascript/getting-started).

## Read a Formula

Formula cells keep both the expression and any last saved calculated result. The library stores these values and does not recalculate; Excel updates results when the workbook is opened.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { readFile } from 'node:fs/promises';
import { Workbook } from '@syncfusion/ej2-xlsx';

const data = await readFile('./data/Input.xlsx');
const workbook: Workbook = await Workbook.open(data);
const sheet = workbook.sheet(0);

const expression = sheet.cell('B2').formula;
const cached = sheet.cell('B2').value;

// Save the workbook.
await workbook.save('ReadAFormulaAndCachedResult.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { readFile } from 'node:fs/promises';
import { Workbook } from '@syncfusion/ej2-xlsx';

const data = await readFile('./data/Input.xlsx');
const workbook = await Workbook.open(data);
const sheet = workbook.sheet(0);

const expression = sheet.cell('B2').formula;
const cached = sheet.cell('B2').value;

// Save the workbook.
await workbook.save('ReadAFormulaAndCachedResult.xlsx');
{% endhighlight %}
{% endtabs %}

## Formula References

A formula can refer to cells on other worksheets and to defined names. Quote a sheet name that contains spaces or special characters.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sales = workbook.sheet(0);
sales.name = 'Sales';
sales.cell('A1').number = 120;
sales.cell('A2').number = 80;

const summary = workbook.addSheet('Q1 Summary');
workbook.names.add('SalesRange', 'Sales!$A$1:$A$2');

// Cell on another sheet
summary.cell('A1').formula = 'Sales!A1+Sales!A2';

// Defined name
summary.cell('A2').formula = 'SUM(SalesRange)';

// Sheet name with a space needs quotes
sales.cell('C1').formula = "'Q1 Summary'!A1*2";

// Save the workbook.
await workbook.save('FormulasAcrossSheets.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sales = workbook.sheet(0);
sales.name = 'Sales';
sales.cell('A1').number = 120;
sales.cell('A2').number = 80;

const summary = workbook.addSheet('Q1 Summary');
workbook.names.add('SalesRange', 'Sales!$A$1:$A$2');

// Cell on another sheet
summary.cell('A1').formula = 'Sales!A1+Sales!A2';

// Defined name
summary.cell('A2').formula = 'SUM(SalesRange)';

// Sheet name with a space needs quotes
sales.cell('C1').formula = "'Q1 Summary'!A1*2";

// Save the workbook.
await workbook.save('FormulasAcrossSheets.xlsx');
{% endhighlight %}
{% endtabs %}

## Array Formulas

An array formula calculates over a range of cells. Use `setFormula` with `type: 'array'` and pass the range that the formula fills in `ref`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 1;
sheet.cell('A2').number = 2;
sheet.cell('A3').number = 3;
sheet.cell('B1').number = 10;
sheet.cell('B2').number = 20;
sheet.cell('B3').number = 30;

// Multiply the two columns and sum the result in one cell
sheet.cell('D1').setFormula('SUM(A1:A3*B1:B3)', { type: 'array', ref: 'D1' });

// Save the workbook.
await workbook.save('ArrayFormulas.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 1;
sheet.cell('A2').number = 2;
sheet.cell('A3').number = 3;
sheet.cell('B1').number = 10;
sheet.cell('B2').number = 20;
sheet.cell('B3').number = 30;

// Multiply the two columns and sum the result in one cell
sheet.cell('D1').setFormula('SUM(A1:A3*B1:B3)', { type: 'array', ref: 'D1' });

// Save the workbook.
await workbook.save('ArrayFormulas.xlsx');
{% endhighlight %}
{% endtabs %}

## Formula Options

By default, setting a formula clears the cached calculated value so that Excel recalculates it when the file opens. Pass `clearCachedValue: false` to keep an existing cached value, and use `getFormula()` to read the formula type and range.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 5;
sheet.cell('B1').setFormula('A1*2', { clearCachedValue: false });

// Read the formula details
const details = sheet.cell('B1').getFormula();
const expression = details ? details.expression : undefined;
const type = details ? details.type : undefined; // 'normal'

// Remove the formula and keep the cached value
// Remove the formula and the cached value

// Save the workbook.
await workbook.save('FormulaOptions.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 5;
sheet.cell('B1').setFormula('A1*2', { clearCachedValue: false });

// Read the formula details
const details = sheet.cell('B1').getFormula();
const expression = details ? details.expression : undefined;
const type = details ? details.type : undefined; // 'normal'

// Remove the formula and keep the cached value
// Remove the formula and the cached value

// Save the workbook.
await workbook.save('FormulaOptions.xlsx');
{% endhighlight %}
{% endtabs %}

The formula `type` is one of `normal`, `array`, `shared`, or `dataTable`.

## Clear a Formula

Clearing a formula removes the expression while keeping any cached calculated value on the cell. Use this when the stored result should remain but the formula should no longer recalculate in Excel.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').formula = 'A2+1';
sheet.cell('A1').formula = undefined;

// Save the workbook.
await workbook.save('ClearAFormula.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').formula = 'A2+1';
sheet.cell('A1').formula = undefined;

// Save the workbook.
await workbook.save('ClearAFormula.xlsx');
{% endhighlight %}
{% endtabs %}

N> By default, assigning a new formula clears the cached calculated value so Excel recalculates when the file is opened.

## Formula Calculation

Loading and saving never evaluate formulas. To compute results, call a calculate method explicitly. Each result is stored as the cell's cached value, the formula is kept, and calculation errors such as `#DIV/0!` or `#NAME?` (unsupported function) become error values instead of throwing.

* `workbook.calculateAllValues()` calculates every formula cell in every worksheet.
* `worksheet.calculate()` calculates the formula cells of one worksheet.
* `worksheet.range(address).calculate()` calculates the formula cells in a range.
* `cell.calculatedValue` evaluates a single cell without storing the result.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 10;
sheet.cell('A2').number = 20;
sheet.cell('B1').formula = 'A1*2';
sheet.cell('B2').formula = 'SUM(A1:A2)';

// Calculate every formula in the workbook
workbook.calculateAllValues();

const doubled = sheet.cell('B1').value; // 20
const total = sheet.cell('B2').formulaNumberValue; // 30

// Evaluate without storing the result
const preview = sheet.cell('B1').calculatedValue;

// Calculate one sheet or one range
sheet.calculate();
sheet.range('B1:B2').calculate();

// Save the workbook.
await workbook.save('FormulaCalculation.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
const sheet = workbook.sheet(0);

sheet.cell('A1').number = 10;
sheet.cell('A2').number = 20;
sheet.cell('B1').formula = 'A1*2';
sheet.cell('B2').formula = 'SUM(A1:A2)';

// Calculate every formula in the workbook
workbook.calculateAllValues();

const doubled = sheet.cell('B1').value; // 20
const total = sheet.cell('B2').formulaNumberValue; // 30

// Evaluate without storing the result
const preview = sheet.cell('B1').calculatedValue;

// Calculate one sheet or one range
sheet.calculate();
sheet.range('B1:B2').calculate();

// Save the workbook.
await workbook.save('FormulaCalculation.xlsx');
{% endhighlight %}
{% endtabs %}

Use `formulaStringValue`, `formulaNumberValue`, `formulaBoolValue`, and `formulaErrorValue` to read a cached result by type; each returns `null` when the result is not of that type. Call `enableSheetCalculations()` and `disableSheetCalculations()` to turn the calculation engine on or off. The calculate methods enable it when needed.

N> Cross-sheet references and workbook-level defined names are resolved; sheet-scoped names are not. Shared, array, and data-table formulas and formulas that reference external workbooks keep their cached value.

## See Also

* [Named Ranges](named-ranges)
* [Cells](working-with-cells)
* [Data Validation](data-validation)
