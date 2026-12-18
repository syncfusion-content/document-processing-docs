---
title: Known Exceptions in JavaScript Excel Library | Syncfusion
description: Learn which errors the Syncfusion JavaScript Excel Library throws, when they occur, and how to handle them.
platform: document-processing
control: Excel
documentation: ug
---

# Known Exceptions in JavaScript Excel Library

The JavaScript Excel Library reports invalid input and unreadable files by throwing errors. Catch these errors around operations that read user input or files, such as opening a workbook, setting a password, or exporting to CSV.

## Error Types

The following error types are exported from `@syncfusion/ej2-xlsx`. Each one extends the standard `Error` class.

| Error type | Thrown when |
|---|---|
| `InvalidArgumentError` | An argument is invalid. For example, an index is out of range, a range is missing or empty, options or geometry are invalid, or a `delimiter` is passed for an XLSX save. |
| `InvalidCsvExportError` | The CSV delimiter is invalid, or the worksheet is too large to export. See [Excel to CSV Conversion](https://help.syncfusion.com/document-processing/excel/conversions/excel-to-csv/javascript/excel-to-csv-conversion). |
| `InvalidCommentError` | Comment options are invalid, or the cell already has a note. See [Comments](working-with-comments). |
| `InvalidThreadedCommentError` | The cell already has a threaded comment. See [Comments](working-with-comments). |
| `InvalidPivotTableError` | The source range has fewer than two rows or has a blank or duplicate heading, a pivot table or field name is blank or duplicated, or a field belongs to another pivot table. See [Pivot Tables](working-with-pivot-tables). |
| `InvalidPasswordError` | An encrypted workbook is opened without a password or with the wrong one, or a password is longer than 255 characters. See [Security](working-with-worksheet-and-workbook-protection). |
| `InvalidProtectionError` | A protection password is required but missing or wrong, or an allowed edit range name is invalid or already used. See [Security](working-with-worksheet-and-workbook-protection). |
| `UnsupportedEncryptionError` | The file uses an encryption scheme that the library cannot read. See [Security](working-with-worksheet-and-workbook-protection). |

N> Some operations throw the standard `RangeError` when a numeric index is outside the valid range, for example when a sheet index is out of bounds.

## Handle Errors

Check the error type with `instanceof` and respond to each case.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook, InvalidPasswordError, UnsupportedEncryptionError } from '@syncfusion/ej2-xlsx';

try {
  const workbook: Workbook = await Workbook.open('./Encrypted.xlsx', 'wrong-password');
  await workbook.save('Opened.xlsx');
} catch (error) {
  if (error instanceof InvalidPasswordError) {
    // The password is missing or wrong. Ask the user to try again.
  } else if (error instanceof UnsupportedEncryptionError) {
    // The file uses an encryption scheme that the library cannot read.
  } else {
    throw error;
  }
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook, InvalidPasswordError, UnsupportedEncryptionError } from '@syncfusion/ej2-xlsx';

try {
  const workbook = await Workbook.open('./Encrypted.xlsx', 'wrong-password');
  await workbook.save('Opened.xlsx');
} catch (error) {
  if (error instanceof InvalidPasswordError) {
    // The password is missing or wrong. Ask the user to try again.
  } else if (error instanceof UnsupportedEncryptionError) {
    // The file uses an encryption scheme that the library cannot read.
  } else {
    throw error;
  }
}
{% endhighlight %}
{% endtabs %}

## See Also

* [Security](working-with-worksheet-and-workbook-protection)
* [Workbooks](loading-and-saving-workbook)
