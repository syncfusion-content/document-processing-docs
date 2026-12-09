---
title: Simple Mail Merge in JavaScript Word | Syncfusion
description: Learn how to create a Word document template and perform simple mail merge in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Simple Mail Merge in JavaScript Word Library

Mail Merge is a process of merging data from a data source into a Word template document. You can create a Word template with merge fields and execute mail merge using arrays of field names and values or collections of objects.

## Create a Word document template

The following code example shows how to create a Word document template with merge fields.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, FieldType } from '@syncfusion/ej2-docx';

// Creates an instance of a WordDocument
let document = WordDocument.create();
// Sets page margins to the last section of the document
document.lastSection.pageSetup.margins.all = 72;
// Appends text to the last paragraph
document.lastParagraph.appendText('EmployeeId: ');
// Appends merge field to the last paragraph
document.lastParagraph.appendField('EmployeeId', FieldType.MergeField);
document.lastParagraph.appendText('\nName: ');
document.lastParagraph.appendField('Name', FieldType.MergeField);
document.lastParagraph.appendText('\nPhone: ');
document.lastParagraph.appendField('Phone', FieldType.MergeField);
document.lastParagraph.appendText('\nCity: ');
document.lastParagraph.appendField('City', FieldType.MergeField);
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates an instance of a WordDocument
let document = ej.docx.WordDocument.create();
// Sets page margins to the last section of the document
document.lastSection.pageSetup.margins.all = 72;
// Appends text to the last paragraph
document.lastParagraph.appendText('EmployeeId: ');
// Appends merge field to the last paragraph
document.lastParagraph.appendField('EmployeeId', ej.docx.FieldType.MergeField);
document.lastParagraph.appendText('\nName: ');
document.lastParagraph.appendField('Name', ej.docx.FieldType.MergeField);
document.lastParagraph.appendText('\nPhone: ');
document.lastParagraph.appendField('Phone', ej.docx.FieldType.MergeField);
document.lastParagraph.appendText('\nCity: ');
document.lastParagraph.appendField('City', ej.docx.FieldType.MergeField);
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Execute mail merge

The following code example shows how to perform mail merge using arrays of field names and values.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);
const fieldNames: string[] = ['EmployeeId', 'Name', 'Phone', 'City'];
const fieldValues: string[] = ['1001', 'Peter', '+122-2222222', 'London'];
// Performs the mail merge
document.mailMerge.execute(fieldNames, fieldValues);
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);
const fieldNames = ['EmployeeId', 'Name', 'Phone', 'City'];
const fieldValues = ['1001', 'Peter', '+122-2222222', 'London'];
// Performs the mail merge
document.mailMerge.execute(fieldNames, fieldValues);
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

The following code example shows how to perform mail merge using a collection of objects.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Gets the recipient details
const recipients: Recipient[] = getRecipients();

// Performs the mail merge
document.mailMerge.execute(recipients);

document.save('Result.docx');

function getRecipients(): Recipient[] {
    return [
        new Recipient('Nancy', 'Davolio', '507 - 20th Ave. E.Apt. 2A', 'Seattle', 'WA', '98122', 'USA'),
        new Recipient('Andrew', 'Fuller', '908 W. Capital Way', 'Tacoma', 'WA', '98401', 'USA'),
        new Recipient('Janet', 'Leverling', '722 Moss Bay Blvd.', 'Kirkland', 'WA', '98033', 'USA'),
        new Recipient('Margaret', 'Peacock', '4110 Old Redmond Rd.', 'Redmond', 'WA', '98052', 'USA'),
        new Recipient('Steven', 'Buchanan', '14 Garrett Hil', 'London', '', 'SW1 8JR', 'UK')
    ];
}

class Recipient {
    constructor(
        public FirstName: string,
        public LastName: string,
        public Address: string,
        public City: string,
        public State: string,
        public ZipCode: string,
        public Country: string
    ) {}
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Gets the recipient details
const recipients = getRecipients();

// Performs the mail merge
document.mailMerge.execute(recipients);

document.save('Result.docx');

function getRecipients() {
    return [
        { FirstName: 'Nancy', LastName: 'Davolio', Address: '507 - 20th Ave. E.Apt. 2A', City: 'Seattle', State: 'WA', ZipCode: '98122', Country: 'USA' },
        { FirstName: 'Andrew', LastName: 'Fuller', Address: '908 W. Capital Way', City: 'Tacoma', State: 'WA', ZipCode: '98401', Country: 'USA' },
        { FirstName: 'Janet', LastName: 'Leverling', Address: '722 Moss Bay Blvd.', City: 'Kirkland', State: 'WA', ZipCode: '98033', Country: 'USA' },
        { FirstName: 'Margaret', LastName: 'Peacock', Address: '4110 Old Redmond Rd.', City: 'Redmond', State: 'WA', ZipCode: '98052', Country: 'USA' },
        { FirstName: 'Steven', LastName: 'Buchanan', Address: '14 Garrett Hil', City: 'London', State: '', ZipCode: 'SW1 8JR', Country: 'UK' }
    ];
}
{% endhighlight %}
{% endtabs %}