---
title: Mail merge for group in JavaScript Word | Syncfusion
description: Learn how to perform group mail merge in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Mail Merge for group in JavaScript Word Library

You can perform mail merge for a group of records in a Word document using `MailMergeDataTable` and `executeGroup`.

## Execute group mail merge

The following code example shows how to execute group mail merge with an image field handler.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, MailMergeDataTable } from '@syncfusion/ej2-docx';
import { readFileSync } from 'node:fs';

let document = WordDocument.open(data);
// Gets employee details
const employeeList: Employee[] = getEmployees();
// Creates MailMergeDataTable
const dataTable = new MailMergeDataTable('Employees', employeeList);
// Uses the mail merge events handler for image fields
document.mailMerge.mergeImageField = (sender, args) => {
    args.imageStream = readFileSync(`./MailMerge/Group/${args.fieldValue}`);
};
// Performs the mail merge
document.mailMerge.executeGroup(dataTable);
document.save('Result.docx');

function getEmployees(): Employee[] {
    return [
        new Employee('Nancy', 'Smith', 'Sales Representative', '505 - 20th Ave. E. Apt. 2A,', 'Seattle', 'WA', 'USA', 'Nancy.png'),
        new Employee('Andrew', 'Fuller', 'Vice President, Sales', '908 W. Capital Way', 'Tacoma', 'WA', 'USA', 'Andrew.png'),
        new Employee('Roland', 'Mendel', 'Sales Representative', '722 Moss Bay Blvd.', 'Kirkland', 'WA', 'USA', 'Janet.png'),
        new Employee('Margaret', 'Peacock', 'Sales Representative', '4110 Old Redmond Rd.', 'Redmond', 'WA', 'USA', 'Margaret.png'),
        new Employee('Steven', 'Buchanan', 'Sales Manager', '14 Garrett Hill', 'London', '', 'UK', 'Steven.png')
    ];
}

class Employee {
    constructor(
        public FirstName: string,
        public LastName: string,
        public Title: string,
        public Address: string,
        public City: string,
        public Region: string,
        public Country: string,
        public Photo: string
    ) {}
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);
// Gets employee details
const employeeList = getEmployees();
// Creates MailMergeDataTable
const dataTable = new ej.docx.MailMergeDataTable('Employees', employeeList);
// Uses the mail merge events handler for image fields
document.mailMerge.mergeImageField = (sender, args) => {
    args.imageStream = imageBytes;
};
// Performs the mail merge
document.mailMerge.executeGroup(dataTable);
document.save('Result.docx');

function getEmployees() {
    return [
        { FirstName: 'Nancy', LastName: 'Smith', Title: 'Sales Representative', Address: '505 - 20th Ave. E. Apt. 2A,', City: 'Seattle', Region: 'WA', Country: 'USA', Photo: 'Nancy.png' },
        { FirstName: 'Andrew', LastName: 'Fuller', Title: 'Vice President, Sales', Address: '908 W. Capital Way', City: 'Tacoma', Region: 'WA', Country: 'USA', Photo: 'Andrew.png' },
        { FirstName: 'Roland', LastName: 'Mendel', Title: 'Sales Representative', Address: '722 Moss Bay Blvd.', City: 'Kirkland', Region: 'WA', Country: 'USA', Photo: 'Janet.png' },
        { FirstName: 'Margaret', LastName: 'Peacock', Title: 'Sales Representative', Address: '4110 Old Redmond Rd.', City: 'Redmond', Region: 'WA', Country: 'USA', Photo: 'Margaret.png' },
        { FirstName: 'Steven', LastName: 'Buchanan', Title: 'Sales Manager', Address: '14 Garrett Hill', City: 'London', Region: '', Country: 'UK', Photo: 'Steven.png' }
    ];
}
{% endhighlight %}
{% endtabs %}