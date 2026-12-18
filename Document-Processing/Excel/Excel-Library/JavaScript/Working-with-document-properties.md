---
title: Document Properties in JavaScript Excel Library | Syncfusion
description: Set built-in document properties and add, read, update, and remove custom document properties in a workbook with the Syncfusion JavaScript Excel Library.
platform: document-processing
control: Excel
documentation: ug
---

# Document Properties in JavaScript Excel Library

Document properties are metadata stored with the workbook and shown in the file's **Properties** dialog in Excel. The library supports two kinds: [built-in properties](#built-in-document-properties) such as author, keywords, and comments, and [custom properties](#custom-document-properties) that hold your own named values.

## Built-In Document Properties

Built-in document properties store standard workbook metadata such as author, keywords, and comments. These values travel with the file and appear in Excel document information.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();
workbook.author = 'Contoso';

const props = workbook.builtInDocumentProperties;
props.keywords = 'sales report';
props.comments = 'Q1 workbook';

// Save the workbook.
await workbook.save('WorkbookAuthorAndDocumentProperties.xlsx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook = Workbook.create();
workbook.author = 'Contoso';

const props = workbook.builtInDocumentProperties;
props.keywords = 'sales report';
props.comments = 'Q1 workbook';

// Save the workbook.
await workbook.save('WorkbookAuthorAndDocumentProperties.xlsx');
{% endhighlight %}
{% endtabs %}

N> Some document-property fields are package-internal and are stripped from the shipped type definitions. Prefer the public properties documented on `BuiltInDocumentProperties` (for example `author`, `keywords`, `comments`, dates).

## Custom Document Properties

Custom document properties store your own named values, such as a client ID or project code, in the workbook. They appear in the file's **Properties** dialog in Excel. A value can be a string, number, boolean, or date, and its type is detected when you assign it.

### Add Custom Properties

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = Workbook.create();

workbook.customDocumentProperties.add('ClientID', 'ACME-001');
workbook.customDocumentProperties.add('Revision', 3);
workbook.customDocumentProperties.add('Approved', true);
workbook.customDocumentProperties.add('ReviewDate', new Date(2025, 0, 15));

// Save the workbook.
await workbook.save('CustomProperties.xlsx');
{% endhighlight %}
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

### Read and Update

`get(name)` returns the property, or `undefined` when it does not exist. Assign `value` to update it. `type` reports `'string'`, `'number'`, `'boolean'`, or `'date'`. Calling `add` with an existing name returns the existing property.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = await Workbook.open('./CustomProperties.xlsx');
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

### Remove Custom Properties

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { Workbook } from '@syncfusion/ej2-xlsx';

const workbook: Workbook = await Workbook.open('./CustomProperties.xlsx');
const properties = workbook.customDocumentProperties;

if (properties.contains('Approved')) {
  properties.remove('Approved'); // true when removed
}

// Remove every custom property
properties.clear();

// Save the workbook.
await workbook.save('CustomPropertiesRemoved.xlsx');
{% endhighlight %}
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

## See Also

* [Workbooks](loading-and-saving-workbook)
* [Known Exceptions](known-exceptions)
