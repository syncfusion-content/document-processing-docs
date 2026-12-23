---
title: Custom Document Properties in JavaScript Excel Library | Syncfusion
description: Add, read, update, and remove custom document properties in a workbook with the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Custom Document Properties in JavaScript Excel Library

Custom document properties store your own named values, such as a client ID or project code, in the workbook. They appear in the file's **Properties** dialog in Excel. A value can be a string, number, boolean, or date, and its type is detected when you assign it.

## Add custom properties

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();

workbook.customDocumentProperties.add('ClientID', 'ACME-001');
workbook.customDocumentProperties.add('Revision', 3);
workbook.customDocumentProperties.add('Approved', true);
workbook.customDocumentProperties.add('ReviewDate', new Date(2025, 0, 15));

// Save the workbook.
await workbook.save('CustomProperties.xlsx');
{% endhighlight %}
{% endtabs %}

## Read and update custom properties

`get(name)` returns the property, or `undefined` when it does not exist. Assign `value` to update it. `type` reports `'string'`, `'number'`, `'boolean'`, or `'date'`. Calling `add` with an existing name returns the existing property.

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = await Workbook.open('./CustomProperties.xlsx');
const properties = workbook.customDocumentProperties;

const client = properties.get('ClientID');
if (client) {
  const value = client.value; // 'ACME-001'
  const type = client.type; // 'string'
  client.value = 'ACME-002';
}

const count = properties.length;
const first = properties.getAt(0);

// Save the workbook.
await workbook.save('CustomPropertiesUpdated.xlsx');
{% endhighlight %}
{% endtabs %}

## Remove custom properties

{% tabs %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = await Workbook.open('./CustomProperties.xlsx');
const properties = workbook.customDocumentProperties;

if (properties.contains('Approved')) {
  properties.remove('Approved'); // true when removed
}

// Remove every custom property
properties.clear();

// Save the workbook.
await workbook.save('CustomPropertiesRemoved.xlsx');
{% endhighlight %}
{% endtabs %}

N> `getAt(index)` throws a `RangeError` when the index is out of range.
