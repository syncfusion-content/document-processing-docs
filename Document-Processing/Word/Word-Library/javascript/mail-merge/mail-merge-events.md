---
title: Mail merge events in JavaScript Word | Syncfusion
description: Learn how to customize mail merge behavior using mergeField, mergeImageField, beforeClearField, and beforeClearGroupField events in JavaScript Word.
platform: document-processing
control: Word Library
documentation: UG
---

# Mail merge events in JavaScript Word Library

The JavaScript Word library provides mail merge events that allow you to customize formatting, insert images, and handle unmerged fields or groups during mail merge execution.

## MergeField Event

The `mergeField` event occurs for each merge field during mail merge execution. The following code example shows how to apply alternating text color using `mergeField`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, MailMergeDataTable, Color } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);
document.mailMerge.mergeField = (sender, args) => {
    // Sets text color to the alternate mail merge record
    if (args.rowIndex % 2 === 0) {
        args.characterFormat.textColor = Color.Yellow;
    }
};
// Performs the mail merge
document.mailMerge.executeGroup(getEmployeeDataTable());
document.save('Result.docx');

function getEmployeeDataTable(): MailMergeDataTable {
    const employees: Employee[] = [];

    for (let i = 0; i < 20; i++) {
        employees.push(new Employee(`Employee${i}`, `EMP${i}`));
    }

    return new MailMergeDataTable('Employee', employees);
}

class Employee {
    constructor(
        public EmployeeName: string,
        public EmployeeNumber: string
    ) {}
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);
document.mailMerge.mergeField = (sender, args) => {
    // Sets text color to the alternate mail merge record
    if (args.rowIndex % 2 === 0) {
        args.characterFormat.textColor = ej.docx.Color.Yellow;
    }
};
// Performs the mail merge
document.mailMerge.executeGroup(getEmployeeDataTable());
document.save('Result.docx');

function getEmployeeDataTable() {
    const employees = [];

    for (let i = 0; i < 20; i++) {
        employees.push({ EmployeeName: `Employee${i}`, EmployeeNumber: `EMP${i}` });
    }

    return new ej.docx.MailMergeDataTable('Employee', employees);
}
{% endhighlight %}
{% endtabs %}

## MergeImageField Event

The `mergeImageField` event occurs when merging image fields. The following code example shows how to load and resize an image during mail merge.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';
import { readFileSync } from 'node:fs';

let document = WordDocument.open(data);

// Uses the mail merge event handler for image fields
document.mailMerge.mergeImageField = (sender, args) => {
    if (args.fieldName === 'Logo') {
        args.imageStream = readFileSync(`./MailMerge/${args.fieldValue}`);
        // Gets the picture to be merged for image merge field
        let picture = args.picture;
        // Resizes the picture
        picture.height = 50;
        picture.width = 150;
    }
};

// Specifies the field names and field values
const fieldNames: string[] = ['Logo'];
const fieldValues: string[] = ['Logo.png'];

// Executes the mail merge
document.mailMerge.execute(fieldNames, fieldValues);

document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Uses the mail merge event handler for image fields
document.mailMerge.mergeImageField = (sender, args) => {
    if (args.fieldName === 'Logo') {
        args.imageStream = imageBytes;
        // Gets the picture to be merged for image merge field
        let picture = args.picture;
        // Resizes the picture
        picture.height = 50;
        picture.width = 150;
    }
};

// Specifies the field names and field values
const fieldNames = ['Logo'];
const fieldValues = ['Logo.png'];

// Executes the mail merge
document.mailMerge.execute(fieldNames, fieldValues);

document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## BeforeClearField Event

The `beforeClearField` event occurs before an unmerged field is cleared. The following code example shows how to handle unmerged fields using `beforeClearField`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, MailMergeDataTable } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Sets ClearFields to false to preserve unmerged fields
document.mailMerge.clearFields = false;

// Uses the mail merge event to clear specific unmerged fields
document.mailMerge.beforeClearField = (sender, args) => {
    if (args.hasMappedFieldInDataSource) {
        // Check whether the mapped field has a null value
        if (args.fieldValue === null || args.fieldValue === undefined) {
            // Gets the unmerged field name and owner group
            const unmergedFieldName: string = args.fieldName;
            const ownerGroup: string = args.groupName;

            // Sets error message for unmerged fields
            args.fieldValue =
                `Error! The value of MergeField ${unmergedFieldName} of owner group ${ownerGroup} is defined as Null in the data source.`;
        } else {
            // If field value is empty, you can choose whether the unmerged merge field should be cleared
            args.clearField = true;
        }
    } else {
        const unmergedFieldName: string = args.fieldName;

        // Sets error message for fields not found in the data source
        args.fieldValue =
            `Error! The value of MergeField ${unmergedFieldName} is not found in the data source.`;
    }
};

// Executes group mail merge
document.mailMerge.executeGroup(getDataTable());

document.save('Result.docx');

function getDataTable(): MailMergeDataTable {
    const employees: EmployeeRecord[] = [
        new EmployeeRecord('1001', null),
        new EmployeeRecord('1002', ''),
        new EmployeeRecord('1003', 'London')
    ];

    return new MailMergeDataTable('Employee', employees);
}

class EmployeeRecord {
    constructor(
        public EmployeeId: string,
        public City: string | null
    ) {}
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Sets ClearFields to false to preserve unmerged fields
document.mailMerge.clearFields = false;

// Uses the mail merge event to clear specific unmerged fields
document.mailMerge.beforeClearField = (sender, args) => {
    if (args.hasMappedFieldInDataSource) {
        // Check whether the mapped field has a null value
        if (args.fieldValue === null || args.fieldValue === undefined) {
            // Gets the unmerged field name and owner group
            const unmergedFieldName = args.fieldName;
            const ownerGroup = args.groupName;

            // Sets error message for unmerged fields
            args.fieldValue =
                `Error! The value of MergeField ${unmergedFieldName} of owner group ${ownerGroup} is defined as Null in the data source.`;
        } else {
            // If field value is empty, you can choose whether the unmerged merge field should be cleared
            args.clearField = true;
        }
    } else {
        const unmergedFieldName = args.fieldName;

        // Sets error message for fields not found in the data source
        args.fieldValue =
            `Error! The value of MergeField ${unmergedFieldName} is not found in the data source.`;
    }
};

// Executes group mail merge
document.mailMerge.executeGroup(getDataTable());

document.save('Result.docx');

function getDataTable() {
    const employees = [
        { EmployeeId: '1001', City: null },
        { EmployeeId: '1002', City: '' },
        { EmployeeId: '1003', City: 'London' }
    ];

    return new ej.docx.MailMergeDataTable('Employee', employees);
}
{% endhighlight %}
{% endtabs %}

## BeforeClearGroupField Event

The `beforeClearGroupField` event occurs before an unmerged group field is cleared. The following code example shows how to handle unmerged group fields using `beforeClearGroupField`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, MailMergeDataTable } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Sets ClearFields to false to preserve unmerged fields
document.mailMerge.clearFields = false;

// Uses the mail merge event to handle unmerged group fields
document.mailMerge.beforeClearGroupField = (sender, args) => {
    if (!args.hasMappedGroupInDataSource) {
        const groupNameParts = args.groupName.split(':');

        if (groupNameParts[groupNameParts.length - 1] === 'Orders') {
            // Gets alternative data for the unmerged group
            args.alternateValues = getOrders();
        } else {
            // Clears other unmerged groups
            args.clearGroup = true;
        }
    }
};

// Gets employee details
const employeeList: EmployeeDetails[] = getEmployees();

// Creates MailMergeDataTable
const dataTable = new MailMergeDataTable('Employees', employeeList);

// Performs nested mail merge
document.mailMerge.executeNestedGroup(dataTable);

document.save('Result.docx');

function getEmployees(): EmployeeDetails[] {
    const orders: OrderDetails[] = [
        new OrderDetails(
            '10835',
            new Date(2015, 0, 5),
            new Date(2015, 0, 12),
            new Date(2015, 0, 21)
        )
    ];

    const customers: CustomerDetails[] = [
        new CustomerDetails('Maria Anders', 'Maria Anders', 'Berlin', 'Germany', orders),
        new CustomerDetails('Andy', 'Bernard', 'Berlin', 'Germany', null)
    ];

    return [
        new EmployeeDetails('Nancy', 'Smith', '1', '505 - 20th Ave. E. Apt. 2A,', 'Seattle', 'USA', customers)
    ];
}

class EmployeeDetails {
    constructor(
        public FirstName: string,
        public LastName: string,
        public EmployeeID: string,
        public Address: string,
        public City: string,
        public Country: string,
        public Customers: CustomerDetails[]
    ) {}
}

class CustomerDetails {
    constructor(
        public ContactName: string,
        public CompanyName: string,
        public City: string,
        public Country: string,
        public Orders: OrderDetails[] | null
    ) {}
}

class OrderDetails {
    constructor(
        public OrderID: string,
        public OrderDate: Date,
        public ShippedDate: Date,
        public RequiredDate: Date
    ) {}
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Sets ClearFields to false to preserve unmerged fields
document.mailMerge.clearFields = false;

// Uses the mail merge event to handle unmerged group fields
document.mailMerge.beforeClearGroupField = (sender, args) => {
    if (!args.hasMappedGroupInDataSource) {
        const groupNameParts = args.groupName.split(':');

        if (groupNameParts[groupNameParts.length - 1] === 'Orders') {
            // Gets alternative data for the unmerged group
            args.alternateValues = getOrders();
        } else {
            // Clears other unmerged groups
            args.clearGroup = true;
        }
    }
};

// Gets employee details
const employeeList = getEmployees();

// Creates MailMergeDataTable
const dataTable = new ej.docx.MailMergeDataTable('Employees', employeeList);

// Performs nested mail merge
document.mailMerge.executeNestedGroup(dataTable);

document.save('Result.docx');

function getEmployees() {
    const orders = [
        {
            OrderID: '10835',
            OrderDate: new Date(2015, 0, 5),
            ShippedDate: new Date(2015, 0, 12),
            RequiredDate: new Date(2015, 0, 21)
        }
    ];

    const customers = [
        { ContactName: 'Maria Anders', CompanyName: 'Maria Anders', City: 'Berlin', Country: 'Germany', Orders: orders },
        { ContactName: 'Andy', CompanyName: 'Bernard', City: 'Berlin', Country: 'Germany', Orders: null }
    ];

    return [
        { FirstName: 'Nancy', LastName: 'Smith', EmployeeID: '1', Address: '505 - 20th Ave. E. Apt. 2A,', City: 'Seattle', Country: 'USA', Customers: customers }
    ];
}
{% endhighlight %}
{% endtabs %}