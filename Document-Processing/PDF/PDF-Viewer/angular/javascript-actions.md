---
layout: post
title: JavaScript Actions in Angular PDF Viewer | Syncfusion
description: Learn how the Angular PDF Viewer supports Text box and drop-down field format actions for Number, Percentage, Special, and Arbitrary Mask formatting.
platform: document-processing
control: PDF Viewer
documentation: ug
domainurl: ##DomainURL##
---

# JavaScript Actions in Angular PDF Viewer

The Syncfusion Angular PDF Viewer supports Adobe AcroForm text box and drop-down field format actions and calculate actions. Number, Percentage, Special, and Arbitrary Mask formatting behaviors can be applied to PDF form fields so that values are formatted and validated as users type and when a field loses focus. Calculate actions compute a field value from other form fields by using predefined operations, Simplified Field Notation, or custom calculation scripts.

The feature introduces a typed JavaScript action model for format and calculate actions, a `keyPressed` event for handling text field input, and support for parsing and applying Adobe Form Helper scripts. Only supported Adobe helper functions are parsed and executed.

## Key features

- Support for Adobe AcroForm text box and drop-down field format actions.
- A typed JavaScript action model for PDF form fields.
- A `keyPressed` event for validating and masking user input while typing.
- Automatic parsing and application of supported Adobe Form Helper scripts.
- Import, render, edit, and export of forms that contain supported AcroForm format actions.
- A dedicated **Format** tab in Form Designer mode for text box and drop-down fields, used to specify the format dynamically.
- Validation of new drop-down options against the chosen format, with a pop-up message for options that do not match.
- Formatting of the selected drop-down value when focus moves out of the field in fill mode.

## Configure format from the Format tab

In Form Designer mode, selecting a text box field opens the **Textbox Properties** dialog. The **Format** tab is available for text box fields only. Use it to choose a format type and configure the related options. The preview updates as the options change.

![Textbox Properties dialog with the Format tab selected](images/javascript-actions-format-tab.png)

The **Type** drop-down lists the available format types:

![Format type options including None, Number, Percentage, Date, Time, and Special](images/javascript-actions-format-type.png)

| Type | Description |
| --- | --- |
| None | No formatting is applied. The field remains a text box. |
| Number | Formats the value as a number, with optional decimal places, separator style, currency symbol, and negative-value styling. |
| Percentage | Formats the committed value as a percentage. |
| Date | Changes the text box into a [DateTime picker](./forms/manage-form-fields/create-form-fields#datetime-picker) in date mode. The field then uses the DateTime picker calendar and format settings instead of a JavaScript format action. |
| Time | Changes the text box into a [DateTime picker](./forms/manage-form-fields/create-form-fields#datetime-picker) in time mode. The field then uses the DateTime picker time list and format settings instead of a JavaScript format action. |
| Special | Applies a predefined mask, such as ZIP code, ZIP+4, phone number, or Social Security Number, or a custom arbitrary mask. |

N> Choosing **Date** or **Time** in the Format tab converts the text box into a DateTime picker. Custom scripts are not currently handled in the PDF Viewer.

## Configure format for drop-down fields

Drop-down fields support the same Number, Percentage, Special, and Arbitrary Mask format actions as text box fields. In Form Designer mode, double clicking a drop-down field opens the **Dropdown Properties** dialog, which also has a **Format** tab.

![Dropdown Properties dialog with the Format tab selected](images/javascript-actions-dropdown-format-tab.png)

### Validation when adding options

After you choose a format for a drop-down field, the viewer checks each new option against that format. Add options in the **Options** tab of the **Dropdown Properties** dialog. If the option does not match the format, the viewer shows a pop-up with a validation message and does not add the option. For example, with the `AFNumber_Format` action applied, the option `abc` is rejected because it is not a number.

![Validation message shown when an option does not match the format](images/javascript-actions-dropdown-option-validation.png)

### Formatting in fill mode

When a user selects an option in a drop-down field and moves focus out of the field, the viewer applies the configured format to the selected value. For example, with `AFNumber_Format(2, 0, 0, 0, "$", true)`, the option `1234.5` is displayed as `$1,234.50`.

N> Keystroke actions, such as `AFNumber_Keystroke`, apply only when the drop-down field accepts typed input. For other drop-down fields, the format action formats the selected value.

## Supported format actions

### Number format

Number formatting supports decimal precision, separator style, negative-number styling, and an optional currency symbol.

#### Supported scripts

```js
AFNumber_Keystroke(decimals, separator, negative, 0, currency, prepend)
AFNumber_Format(decimals, separator, negative, 0, currency, prepend)
```

#### Parameters

| Parameter | Description |
| --- | --- |
| `decimals` | Number of digits displayed after the decimal separator. |
| `separator` | Numeric separator style. |
| `negative` | Negative number formatting style. |
| `0` | Reserved parameter. Must always be `0`. |
| `currency` | Currency symbol or unit. Use an empty string when no symbol is required. |
| `prepend` | Determines whether the currency appears before (`true`) or after (`false`) the value. |

#### Separator styles

| Value | Example |
| --- | --- |
| 0 | 1,234.56 |
| 1 | 1234.56 |
| 2 | 1.234,56 |
| 3 | 1234,56 |

#### Negative number styles

| Value | Display |
| --- | --- |
| 0 | -1234.56 (black) |
| 1 | -1234.56 (red) |
| 2 | (1234.56) (black) |
| 3 | (1234.56) (red) |

The **Show parentheses** and **Use red text** options in the Format tab map to these negative styles. Currency symbol and symbol location map to the `currency` and `prepend` parameters.

#### Example

```js
AFNumber_Format(2, 0, 0, 0, "$", true)
```

Displays:

```
$1,234.56
```

![Number format options in the Format tab](images/javascript-actions-number-format.png)

### Percentage format

Percentage formatting supports decimal precision and separator style. The committed value is scaled once when it is formatted. Focusing or blurring the field again does not scale the value a second time.

#### Supported scripts

```js
AFPercent_Keystroke(decimals, separator)
AFPercent_Format(decimals, separator)
```

#### Parameters

| Parameter | Description |
| --- | --- |
| `decimals` | Number of decimal places. |
| `separator` | Numeric separator style. Uses the same values as the number format. |

#### Example

```js
AFPercent_Format(2, 0)
```

Input:

```
0.5
```

Output:

```
50.00%
```

N> Percentage formatting scales the committed value only once. Additional focus or blur operations do not reapply scaling.

![Percentage format options in the Format tab](images/javascript-actions-percentage-format.png)

### Special format

Special formatting applies a predefined mask for common data types.

#### Supported scripts

```js
AFSpecial_Keystroke(type)
AFSpecial_Format(type)
```

#### Supported types

| Type | Format | Example |
| --- | --- | --- |
| 0 | ZIP Code | 12345 |
| 1 | ZIP+4 | 12345-6789 |
| 2 | Phone Number | (123) 456-7890 |
| 3 | Social Security Number | 123-45-6789 |

#### Examples

ZIP Code:

```js
AFSpecial_Format(0)
```

Phone Number:

```js
AFSpecial_Format(2)
```

Social Security Number:

```js
AFSpecial_Format(3)
```

N> Phone numbers support both 7-digit (`456-7890`) and 10-digit (`(123) 456-7890`) formats. Existing punctuation is normalized before the mask is applied again.

![Special format options in the Format tab](images/javascript-actions-special-format.png)

### Arbitrary mask format

An arbitrary mask validates and formats input with a custom pattern. `AFSpecial_KeystrokeEx` does not have a corresponding format action. The viewer reconstructs the display from the configured mask while rendering the field.

#### Supported script

```js
AFSpecial_KeystrokeEx("mask")
```

#### Mask tokens

| Token | Description |
| --- | --- |
| `9` | Numeric digit (0-9). |
| `A` | Alphabetic character (A-Z, a-z). |
| `O` | Alphanumeric character. |
| `X` | Any printable character. |

#### Examples

License number:

```js
AFSpecial_KeystrokeEx("AAA-9999")
```

Input:

```
ABC1234
```

Output:

```
ABC-1234
```

Product code:

```js
AFSpecial_KeystrokeEx("AA-999-AA")
```

Input:

```
AB123CD
```

Output:

```
AB-123-CD
```

N> `AFSpecial_KeystrokeEx` does not provide a corresponding format action. The viewer reconstructs the display format from the configured mask during rendering.

![Arbitrary mask options in the Format tab](images/javascript-actions-arbitrary-mask.png)

## Add form fields with format actions

Inject the `FormFields` and `FormDesigner` modules, then pass an `actions` object when adding a text box or drop-down field. The following example adds Number, Percentage, Special, and Arbitrary Mask text boxes and drop-down fields. Both field types use the same `actions` object, so the drop-down fields reuse the scripts of the text boxes. A drop-down field also needs an `options` array.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  PdfViewerModule,
  LinkAnnotationService,
  BookmarkViewService,
  MagnificationService,
  ThumbnailViewService,
  ToolbarService,
  NavigationService,
  TextSearchService,
  TextSelectionService,
  PrintService,
  AnnotationService,
  FormFieldsService,
  FormDesignerService,
  PdfViewerComponent
} from '@syncfusion/ej2-angular-pdfviewer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PdfViewerModule],
  providers: [
    LinkAnnotationService,
    BookmarkViewService,
    MagnificationService,
    ThumbnailViewService,
    ToolbarService,
    NavigationService,
    TextSearchService,
    TextSelectionService,
    PrintService,
    AnnotationService,
    FormFieldsService,
    FormDesignerService
  ],
  template: `
    <div class="control-section" style="margin-bottom: 8px">
      <button (click)="addFormatFields()">Add Format Textbox Fields</button>
      <button (click)="addDropDownFields()">Add Format Dropdown Fields</button>
    </div>
    <ejs-pdfviewer
      #pdfViewer
      id="container"
      [documentPath]="documentPath"
      [resourceUrl]="resourceUrl"
      style="height: 640px; display: block">
    </ejs-pdfviewer>
  `
})
export class AppComponent {
  @ViewChild('pdfViewer')
  public pdfViewer: PdfViewerComponent;

  public documentPath = 'https://cdn.syncfusion.com/content/pdf/pdf-succinctly.pdf';
  public resourceUrl = 'https://cdn.syncfusion.com/ej2/31.2.2/dist/ej2-pdfviewer-lib';

  // The same actions are used for text boxes and drop-down fields.
  private formatFields = [
    {
      name: 'Number',
      tooltip: 'Amount',
      options: ['1234.5', '99'],
      actions: {
        keyPressed: { script: 'AFNumber_Keystroke(2, 0, 0, 0, "$", true)' },
        format: { script: 'AFNumber_Format(2, 0, 0, 0, "$", true)' }
      }
    },
    {
      name: 'Percent',
      tooltip: 'Percentage field',
      options: ['0.5', '0.25'],
      actions: {
        format: { script: 'AFPercent_Format(2, 0)' }
      }
    },
    {
      name: 'Special',
      tooltip: 'Special format',
      options: ['12345', '67890'],
      actions: {
        format: { script: 'AFSpecial_Format(0)' }
      }
    },
    {
      name: 'Mask',
      tooltip: 'Mask field',
      options: ['ABC-1234', 'XYZ-5678'],
      actions: {
        keyPressed: { script: 'AFSpecial_KeystrokeEx("AAA-9999")' }
      }
    }
  ];

  private addFields(fieldType: 'Textbox' | 'DropDown', x: number): void {
    this.formatFields.forEach((field, index) => {
      const properties: any = {
        name: field.name + fieldType + 'Field',
        bounds: { X: x, Y: 200 + index * 60, Width: 200, Height: 24 },
        pageNumber: 1,
        tooltip: field.tooltip,
        actions: field.actions
      };
      if (fieldType === 'DropDown') {
        properties.options = field.options.map((value) => ({ itemName: value, itemValue: value }));
      }
      this.pdfViewer.formDesignerModule.addFormField(fieldType, properties);
    });
  }

  public addFormatFields(): void {
    this.addFields('Textbox', 146);
  }

  public addDropDownFields(): void {
    this.addFields('DropDown', 446);
  }
}
{% endhighlight %}
{% endtabs %}

## Supported action properties

```js
actions: {
  keyPressed: {
    script: '...'
  },
  format: {
    script: '...'
  },
  calculate: {
    script: '...'
  }
}
```

| Property | Description |
| --- | --- |
| `keyPressed` | Invoked during user input validation and masking, where typing is supported. |
| `format` | Invoked when formatting the committed field value in text box and drop-down fields. |
| `calculate` | Invoked to compute the field value from other form fields. Supported for text box and drop-down fields. |

## Calculate actions

Calculate actions compute the value of a text box or drop-down field from the values of other form fields. The viewer reads the calculate action (`/AA /C`), the calculation order (`/CO`), and the calculated value (`/V`) when a PDF loads, and writes them back when the PDF is saved. Calculate actions run both in Form Designer mode and in form-filling mode, so a PDF with embedded calculate actions is calculated without injecting the `FormDesigner` module.

### Configure calculation from the Calculate tab

In Form Designer mode, add a text box field, open its properties panel, and choose the **Calculate** tab. Use it to define how the field value is calculated.

![Textbox Properties dialog with the Calculate tab selected](images/javascript-actions-calculate-tab.png)

### Predefined operations

The following operations compute the value from a list of source fields:

| Operation | Code | Description |
| --- | --- | --- |
| Sum | `SUM` | Adds the values of the source fields. |
| Product | `PRD` | Multiplies the values of the source fields. |
| Average | `AVG` | Returns the average of the values of the source fields. |
| Minimum | `MIN` | Returns the smallest value of the source fields. |
| Maximum | `MAX` | Returns the largest value of the source fields. |

```js
AFSimple_Calculate("SUM", new Array("Quantity", "Price"))
```

In the **Calculate** tab, choose a predefined operation from the **Condition** drop-down and select the source fields in **Field Pick**.

![Calculate tab with the Sum condition and the Field Pick list](images/javascript-actions-calculate-sum.png)

### Simplified Field Notation

Simplified Field Notation (SFN) evaluates an arithmetic expression that references fields by name. Field references, the operators `+`, `-`, `*`, `/`, and parentheses are supported.

```js
(Quantity * Price) - Discount
```

### Custom calculation script

A custom calculation script sets the value of the field through `event.value`. The viewer parses and interprets the script itself, and supports the following Acrobat JavaScript APIs and helpers:

- Field access, such as `this.getField("name").value`.
- Event values, such as `event.value`.
- Mathematical operations through `Math`.
- String manipulation methods.
- Date utilities.
- Supported document properties.

```js
var quantity = Number(this.getField("Quantity").value);
var price = Number(this.getField("Price").value);
event.value = quantity * price;
```

N> Unsupported JavaScript operations are not executed. A script that is invalid, refers to a missing field, or fails during execution leaves the field value unchanged and does not stop the calculation of other fields.

To enter a script in the UI, choose **Custom Calculation Script** in the **Condition** drop-down and type the script in the **Calculation Script** box.

![Calculate tab with a custom calculation script](images/javascript-actions-calculate-script.png)

### Add or update a calculate action programmatically

Use the `calculate` property of `actions` with the `addFormField` and `updateFormField` APIs. `viewer` refers to the PDF Viewer instance. Setting an empty `script` removes the calculation.

```js
// Add a calculated text box.
viewer.formDesignerModule.addFormField('Textbox', {
  name: 'Total',
  bounds: { X: 146, Y: 400, Width: 200, Height: 24 },
  pageNumber: 1,
  actions: {
    calculate: { script: 'AFSimple_Calculate("SUM", new Array("Quantity", "Price"))' }
  }
});

// Change the calculation of the existing field.
var total = viewer.formFieldCollections.filter(function (field) { return field.name === 'Total'; })[0];
viewer.formDesignerModule.updateFormField(total, {
  actions: {
    calculate: { script: 'event.value = this.getField("Quantity").value * this.getField("Price").value;' }
  }
});
```

### Calculation behavior

- **Dependencies:** The viewer identifies the source fields that a calculation references and runs the calculations in the calculation order. Chained calculations are supported, and recursive execution is prevented.
- **Automatic recalculation:** A calculation runs again when a text box value is committed, when a drop-down selection changes, or when a field value is updated programmatically.
- **Drop-down fields:** The calculated result is matched against the export values of the drop-down options, and the matching option is selected.
- **Format actions:** If the field also has a format action, the format is applied after the calculation. The underlying calculated value is preserved.
- **Field state:** Calculation scripts and calculated values are kept when a field is modified, reset, cleared, imported, or exported. In Form Designer mode they also follow field addition, deletion, and undo/redo.
- **Pages not rendered:** Calculated values are synchronized to fields on pages that are not yet rendered.

## Security considerations

To keep document security intact:

- Only supported Adobe Form Helper functions are executed.
- Custom calculation scripts run in the viewer's own interpreter, which restricts unsupported JavaScript operations and uncontrolled recursion.
- Other custom scripts are not currently handled in the PDF Viewer.
- Script parameters are parsed and validated before execution.

This provides Acrobat-compatible text box and drop-down field formatting for the supported helper functions without running arbitrary JavaScript from the document.

## See also

- [Form Designer](./forms/form-designer)
- [Create form fields](./forms/manage-form-fields/create-form-fields)
- [Form field events](./forms/form-field-events)
- [Form validation](./forms/form-validation)

N> [View Sample in GitHub](https://github.com/SyncfusionExamples/angular-pdf-viewer-examples/tree/master/JavaScript%20Actions).
