---
title: Mail merge options in JavaScript Word | Syncfusion
description: Learn how to configure mail merge options such as field mapping, retrieving merge field names, removing empty paragraphs or groups, and inserting rows in JavaScript Word.
platform: document-processing
control: Word Library
documentation: UG
---

# Mail merge options in JavaScript Word Library

The JavaScript Word library provides options to customize mail merge execution, including field mapping, retrieving field and group names, removing empty paragraphs, fields, or groups, restarting numbering, inserting records as new rows, starting groups on a new page, and skipping specific images.

## Field Mapping

The following code example shows how to map merge field names in a document to data source column names.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

const fieldNames: string[] = ['Employee_Id_InDataSource', 'Name_InDataSource', 'Phone_InDataSource', 'City_InDataSource'];
const fieldValues: string[] = ['101', 'John', '+122-2000466', 'Houston'];

document.mailMerge.mappedFields.add('Employee_Id_InDocument', 'Employee_Id_InDataSource');
document.mailMerge.mappedFields.add('Name_InDocument', 'Name_InDataSource');
document.mailMerge.mappedFields.add('Phone_InDocument', 'Phone_InDataSource');
document.mailMerge.mappedFields.add('City_InDocument', 'City_InDataSource');

document.mailMerge.execute(fieldNames, fieldValues);
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

const fieldNames = ['Employee_Id_InDataSource', 'Name_InDataSource', 'Phone_InDataSource', 'City_InDataSource'];
const fieldValues = ['101', 'John', '+122-2000466', 'Houston'];

document.mailMerge.mappedFields.add('Employee_Id_InDocument', 'Employee_Id_InDataSource');
document.mailMerge.mappedFields.add('Name_InDocument', 'Name_InDataSource');
document.mailMerge.mappedFields.add('Phone_InDocument', 'Phone_InDataSource');
document.mailMerge.mappedFields.add('City_InDocument', 'City_InDataSource');

document.mailMerge.execute(fieldNames, fieldValues);
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Retrieve the merge field names

The following code example shows how to retrieve all merge field names, group names, and field names within a specific group.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Gets the merge field names from the document
let fieldNames: string[] = document.mailMerge.getMergeFieldNames();

console.log('All merge field names in the Word document:');
fieldNames.forEach((fieldName: string) => console.log(fieldName));

// Gets the merge field group names from the document
const groupNames: string[] = document.mailMerge.getMergeGroupNames();

console.log('\n\nMerge field group names in the Word document:');
groupNames.forEach((groupName: string) => console.log(groupName));

// Gets the fields from the specified group
const fieldNamesInGroup: string[] = document.mailMerge.getMergeFieldNames(groupNames[1]);

console.log(`\n\nMerge field names in ${groupNames[1]} Group:`);
fieldNamesInGroup.forEach((fieldName: string) => console.log(fieldName));
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Gets the merge field names from the document
let fieldNames = document.mailMerge.getMergeFieldNames();

console.log('All merge field names in the Word document:');
fieldNames.forEach((fieldName) => console.log(fieldName));

// Gets the merge field group names from the document
const groupNames = document.mailMerge.getMergeGroupNames();

console.log('\n\nMerge field group names in the Word document:');
groupNames.forEach((groupName) => console.log(groupName));

// Gets the fields from the specified group
const fieldNamesInGroup = document.mailMerge.getMergeFieldNames(groupNames[1]);

console.log(`\n\nMerge field names in ${groupNames[1]} Group:`);
fieldNamesInGroup.forEach((fieldName) => console.log(fieldName));
{% endhighlight %}
{% endtabs %}

## Remove empty paragraphs

The following code example shows how to remove paragraphs that become empty after mail merge.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);
document.mailMerge.removeEmptyParagraphs = true;

const fieldNames: string[] = ['EmployeeName', 'EmployeeId', 'City'];
const fieldValues: string[] = ['John', '101', 'London'];

document.mailMerge.execute(fieldNames, fieldValues);
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);
document.mailMerge.removeEmptyParagraphs = true;

const fieldNames = ['EmployeeName', 'EmployeeId', 'City'];
const fieldValues = ['John', '101', 'London'];

document.mailMerge.execute(fieldNames, fieldValues);
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Remove empty merge fields

The following code example shows how to preserve unmerged fields by setting `clearFields` to `false`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

document.mailMerge.clearFields = false;

const fieldNames: string[] = ['EmployeeId', 'Phone', 'City'];
const fieldValues: string[] = ['1001', '+91-9999999999', 'London'];

document.mailMerge.execute(fieldNames, fieldValues);
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

document.mailMerge.clearFields = false;

const fieldNames = ['EmployeeId', 'Phone', 'City'];
const fieldValues = ['1001', '+91-9999999999', 'London'];

document.mailMerge.execute(fieldNames, fieldValues);
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Remove Empty Group

The following code example shows how to remove empty groups when executing a nested mail merge.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { MailMergeDataTable, WordDocument } from '@syncfusion/ej2-docx';

class OrderDetails {
    constructor(
        public OrderID: string,
        public OrderDate: string,
        public ShippedDate: string,
        public RequiredDate: string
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

let document = WordDocument.open(data);

// Get employee data
const employees: EmployeeDetails[] = getEmployees();

// Create root MailMergeDataTable
const dataTable = new MailMergeDataTable('Employees', employees);

// Remove empty groups
document.mailMerge.removeEmptyGroup = true;

// Execute nested mail merge
document.mailMerge.executeNestedGroup(dataTable);

// Save result
document.save('OutputRemoveEmptygroup.docx');

function getEmployees(): EmployeeDetails[] {
    const orders: OrderDetails[] = [
        new OrderDetails('10835', '2015-01-05', '2015-01-12', '2015-01-21')
    ];

    const customers: CustomerDetails[] = [
        new CustomerDetails('Maria Anders', 'Maria Anders', 'Berlin', 'Germany', orders),
        new CustomerDetails('Andy', 'Bernard', 'Berlin', 'Germany', null)
    ];

    return [
        new EmployeeDetails('Nancy', 'Smith', '1', '505 - 20th Ave. E. Apt. 2A', 'Seattle', 'USA', customers)
    ];
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Get employee data
const employees = getEmployees();

// Create root MailMergeDataTable
const dataTable = new ej.docx.MailMergeDataTable('Employees', employees);

// Remove empty groups
document.mailMerge.removeEmptyGroup = true;

// Execute nested mail merge
document.mailMerge.executeNestedGroup(dataTable);

// Save result
document.save('OutputRemoveEmptygroup.docx');

function getEmployees() {
    const orders = [
        { OrderID: '10835', OrderDate: '2015-01-05', ShippedDate: '2015-01-12', RequiredDate: '2015-01-21' }
    ];

    const customers = [
        { ContactName: 'Maria Anders', CompanyName: 'Maria Anders', City: 'Berlin', Country: 'Germany', Orders: orders },
        { ContactName: 'Andy', CompanyName: 'Bernard', City: 'Berlin', Country: 'Germany', Orders: null }
    ];

    return [
        { FirstName: 'Nancy', LastName: 'Smith', EmployeeID: '1', Address: '505 - 20th Ave. E. Apt. 2A', City: 'Seattle', Country: 'USA', Customers: customers }
    ];
}
{% endhighlight %}
{% endtabs %}

## Restart numbering

The following code example shows how to restart list numbering during group mail merge.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { MailMergeDataTable, WordDocument } from '@syncfusion/ej2-docx';

class Employee {
    constructor(
        public EmployeeID: string,
        public EmployeeName: string,
        public Location: string
    ) {}
}

// Loads the template document
let document = WordDocument.open(data);

// Creates employee details collection
const employeeList: Employee[] = [
    new Employee('101', 'Nancy Davolio', 'Seattle, WA, USA'),
    new Employee('102', 'Andrew Fuller', 'Tacoma, WA, USA'),
    new Employee('103', 'Janet Leverling', 'Kirkland, WA, USA')
];

// Creates MailMergeDataTable
const dataTable = new MailMergeDataTable('Employee', employeeList);

// Performs mail merge
document.mailMerge.executeGroup(dataTable);

// Saves the document
document.save('OutputRestartNumbering.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Loads the template document
let document = ej.docx.WordDocument.open(data);

// Creates employee details collection
const employeeList = [
    { EmployeeID: '101', EmployeeName: 'Nancy Davolio', Location: 'Seattle, WA, USA' },
    { EmployeeID: '102', EmployeeName: 'Andrew Fuller', Location: 'Tacoma, WA, USA' },
    { EmployeeID: '103', EmployeeName: 'Janet Leverling', Location: 'Kirkland, WA, USA' }
];

// Creates MailMergeDataTable
const dataTable = new ej.docx.MailMergeDataTable('Employee', employeeList);

// Performs mail merge
document.mailMerge.executeGroup(dataTable);

// Saves the document
document.save('OutputRestartNumbering.docx');
{% endhighlight %}
{% endtabs %}

## Insert as new row

The following code example shows how to insert each group record as a new table row using `insertAsNewRow`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { MailMergeDataTable, WordDocument } from '@syncfusion/ej2-docx';

class CompatibleVersion {
    constructor(public WordVersion: string) {}
}

// Opens the template document
let document = WordDocument.open(data);

// Creates the data source
const compatibleVersions: CompatibleVersion[] = [
    new CompatibleVersion('Microsoft Word 97-2003'),
    new CompatibleVersion('Microsoft Word 2007'),
    new CompatibleVersion('Microsoft Word 2010'),
    new CompatibleVersion('Microsoft Word 2013'),
    new CompatibleVersion('Microsoft Word 2019')
];

// Creates MailMergeDataTable
const dataTable = new MailMergeDataTable('CompatibleVersions', compatibleVersions);

// Enables insertion as a new row for each record
document.mailMerge.insertAsNewRow = true;

// Executes mail merge
document.mailMerge.executeGroup(dataTable);

// Saves the document
document.save('OutputInsertewRow.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens the template document
let document = ej.docx.WordDocument.open(data);

// Creates the data source
const compatibleVersions = [
    { WordVersion: 'Microsoft Word 97-2003' },
    { WordVersion: 'Microsoft Word 2007' },
    { WordVersion: 'Microsoft Word 2010' },
    { WordVersion: 'Microsoft Word 2013' },
    { WordVersion: 'Microsoft Word 2019' }
];

// Creates MailMergeDataTable
const dataTable = new ej.docx.MailMergeDataTable('CompatibleVersions', compatibleVersions);

// Enables insertion as a new row for each record
document.mailMerge.insertAsNewRow = true;

// Executes mail merge
document.mailMerge.executeGroup(dataTable);

// Saves the document
document.save('OutputInsertewRow.docx');
{% endhighlight %}
{% endtabs %}

## Start At new page

The following code example shows how to start each group record on a new page using `startAtNewPage`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { MailMergeDataTable, WordDocument } from '@syncfusion/ej2-docx';

class OrderDetails {
    constructor(
        public ProductID: string,
        public ProductName: string,
        public UnitPrice: string,
        public Quantity: string,
        public Discount: string,
        public ExtendedPrice: string
    ) {}
}

class OrderInfo {
    constructor(
        public OrderID: string,
        public ShipName: string,
        public ShipAddress: string,
        public ShipCity: string,
        public ShipPostalCode: string,
        public ShipCountry: string,
        public CustomerID: string,
        public Address: string,
        public PostalCode: string,
        public City: string,
        public Country: string,
        public Salesperson: string,
        public Customers_CompanyName: string,
        public OrderDate: string,
        public RequiredDate: string,
        public ShippedDate: string,
        public Shippers_CompanyName: string
    ) {}
}

class OrderTotals {
    constructor(
        public Subtotal: string,
        public Freight: string,
        public Total: string
    ) {}
}

class Invoice {
    constructor(
        public Orders: OrderInfo[],
        public Order: OrderDetails[],
        public OrderTotals: OrderTotals[]
    ) {}
}

let document = WordDocument.open(data);

// Get invoice data
const invoices: Invoice[] = getInvoices();

// Create mail merge data table
const dataTable = new MailMergeDataTable('Invoice', invoices);

// Start each invoice on a new page
document.mailMerge.startAtNewPage = true;

// Execute nested mail merge
document.mailMerge.executeNestedGroup(dataTable);

// Save document
document.save('OutputStartAtNewPage.docx');

function getInvoices(): Invoice[] {
    const invoices: Invoice[] = [];

    let orders: OrderInfo[] = [
        new OrderInfo(
            '10248',
            'Vins et alcools Chevalier',
            "59 rue de l'Abbaye",
            'Reims',
            '51100',
            'France',
            'VINET',
            "59 rue de l'Abbaye",
            '51100',
            'Reims',
            'France',
            'Steven Buchanan',
            'Vins et alcools Chevalier',
            '1996-07-04',
            '1996-08-01',
            '1996-07-16',
            'Federal Shipping'
        )
    ];

    let orderItems: OrderDetails[] = [
        new OrderDetails('1', 'Chai', '14.4', '45', '0.2', '518.4'),
        new OrderDetails('2', 'Boston Crab Meat', '14.7', '40', '0.2', '470.4')
    ];

    let totals: OrderTotals[] = [
        new OrderTotals('440', '32.8', '472.38')
    ];

    invoices.push(new Invoice(orders, orderItems, totals));

    orders = [
        new OrderInfo(
            '10249',
            'Toms Spezialitäten',
            'Luisenstr. 48',
            'Münster',
            '51100',
            'Germany',
            'TOMSP',
            'Luisenstr. 48',
            '51100',
            'Münster',
            'Germany',
            'Michael Suyama',
            'Toms Spezialitäten',
            '1996-07-05',
            '1996-08-02',
            '1996-07-17',
            'Speedy Express'
        )
    ];

    orderItems = [
        new OrderDetails('1', 'Chai', '18', '45', '0.2', '618.4'),
        new OrderDetails('4', 'Alice Mutton', '39', '100', '0', '3900')
    ];

    totals = [
        new OrderTotals('1863.4', '11.61', '1875.01')
    ];

    invoices.push(new Invoice(orders, orderItems, totals));

    orders = [
        new OrderInfo(
            '10250',
            'Hanari Carnes',
            'Rua do Paço, 67',
            'Rio de Janeiro',
            '05454-876',
            'Brazil',
            'HANAR',
            'Rua do Paço, 67',
            '05454-876',
            'Rio de Janeiro',
            'Brazil',
            'Margaret Peacock',
            'Hanari Carnes',
            '1996-07-06',
            '1996-08-03',
            '1996-07-18',
            'United Package'
        )
    ];

    orderItems = [
        new OrderDetails('65', 'Louisiana Fiery Hot Pepper Sauce', '16.8', '15', '0.15', '214.2'),
        new OrderDetails('51', 'Manjimup Dried Apples', '42.4', '35', '0.15', '1261.4')
    ];

    totals = [
        new OrderTotals('1552.6', '65.83', '1618.43')
    ];

    invoices.push(new Invoice(orders, orderItems, totals));

    return invoices;
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Get invoice data
const invoices = getInvoices();

// Create mail merge data table
const dataTable = new ej.docx.MailMergeDataTable('Invoice', invoices);

// Start each invoice on a new page
document.mailMerge.startAtNewPage = true;

// Execute nested mail merge
document.mailMerge.executeNestedGroup(dataTable);

// Save document
document.save('OutputStartAtNewPage.docx');

function getInvoices() {
    return [
        {
            Orders: [{
                OrderID: '10248', ShipName: 'Vins et alcools Chevalier', ShipAddress: "59 rue de l'Abbaye",
                ShipCity: 'Reims', ShipPostalCode: '51100', ShipCountry: 'France', CustomerID: 'VINET',
                Address: "59 rue de l'Abbaye", PostalCode: '51100', City: 'Reims', Country: 'France',
                Salesperson: 'Steven Buchanan', Customers_CompanyName: 'Vins et alcools Chevalier',
                OrderDate: '1996-07-04', RequiredDate: '1996-08-01', ShippedDate: '1996-07-16', Shippers_CompanyName: 'Federal Shipping'
            }],
            Order: [
                { ProductID: '1', ProductName: 'Chai', UnitPrice: '14.4', Quantity: '45', Discount: '0.2', ExtendedPrice: '518.4' },
                { ProductID: '2', ProductName: 'Boston Crab Meat', UnitPrice: '14.7', Quantity: '40', Discount: '0.2', ExtendedPrice: '470.4' }
            ],
            OrderTotals: [{ Subtotal: '440', Freight: '32.8', Total: '472.38' }]
        },
        {
            Orders: [{
                OrderID: '10249', ShipName: 'Toms Spezialitäten', ShipAddress: 'Luisenstr. 48',
                ShipCity: 'Münster', ShipPostalCode: '51100', ShipCountry: 'Germany', CustomerID: 'TOMSP',
                Address: 'Luisenstr. 48', PostalCode: '51100', City: 'Münster', Country: 'Germany',
                Salesperson: 'Michael Suyama', Customers_CompanyName: 'Toms Spezialitäten',
                OrderDate: '1996-07-05', RequiredDate: '1996-08-02', ShippedDate: '1996-07-17', Shippers_CompanyName: 'Speedy Express'
            }],
            Order: [
                { ProductID: '1', ProductName: 'Chai', UnitPrice: '18', Quantity: '45', Discount: '0.2', ExtendedPrice: '618.4' },
                { ProductID: '4', ProductName: 'Alice Mutton', UnitPrice: '39', Quantity: '100', Discount: '0', ExtendedPrice: '3900' }
            ],
            OrderTotals: [{ Subtotal: '1863.4', Freight: '11.61', Total: '1875.01' }]
        },
        {
            Orders: [{
                OrderID: '10250', ShipName: 'Hanari Carnes', ShipAddress: 'Rua do Paço, 67',
                ShipCity: 'Rio de Janeiro', ShipPostalCode: '05454-876', ShipCountry: 'Brazil', CustomerID: 'HANAR',
                Address: 'Rua do Paço, 67', PostalCode: '05454-876', City: 'Rio de Janeiro', Country: 'Brazil',
                Salesperson: 'Margaret Peacock', Customers_CompanyName: 'Hanari Carnes',
                OrderDate: '1996-07-06', RequiredDate: '1996-08-03', ShippedDate: '1996-07-18', Shippers_CompanyName: 'United Package'
            }],
            Order: [
                { ProductID: '65', ProductName: 'Louisiana Fiery Hot Pepper Sauce', UnitPrice: '16.8', Quantity: '15', Discount: '0.15', ExtendedPrice: '214.2' },
                { ProductID: '51', ProductName: 'Manjimup Dried Apples', UnitPrice: '42.4', Quantity: '35', Discount: '0.15', ExtendedPrice: '1261.4' }
            ],
            OrderTotals: [{ Subtotal: '1552.6', Freight: '65.83', Total: '1618.43' }]
        }
    ];
}
{% endhighlight %}
{% endtabs %}

## Skip to merge image

The following code example shows how to skip merging a specific image by setting `args.skip = true` in `mergeImageField`.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';
import { readFileSync } from 'node:fs';

let document = WordDocument.open(data);

// Uses the mail merge event handler for image fields
document.mailMerge.mergeImageField = (sender, args) => {
    // Skip merging a specific image
    if (args.fieldName === 'Andrew') {
        args.skip = true;
        return;
    }

    // Loads image
    args.imageStream = readFileSync(args.fieldValue as string);

    // Gets the picture to be merged
    const picture = args.picture;

    // Resizes the picture
    picture.height = 100;
    picture.width = 100;
};

// Specifies the field names and field values
const fieldNames: string[] = ['Nancy', 'Andrew', 'Steven'];
const fieldValues: string[] = ['Nancy.png', 'Andrew.png', 'Steven.png'];

// Executes the mail merge
document.mailMerge.execute(fieldNames, fieldValues);

// Saves the document
document.save('ResultSkipData.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Uses the mail merge event handler for image fields
document.mailMerge.mergeImageField = (sender, args) => {
    // Skip merging a specific image
    if (args.fieldName === 'Andrew') {
        args.skip = true;
        return;
    }

    // Loads image
    args.imageStream = imageBytes;

    // Gets the picture to be merged
    const picture = args.picture;

    // Resizes the picture
    picture.height = 100;
    picture.width = 100;
};

// Specifies the field names and field values
const fieldNames = ['Nancy', 'Andrew', 'Steven'];
const fieldValues = ['Nancy.png', 'Andrew.png', 'Steven.png'];

// Executes the mail merge
document.mailMerge.execute(fieldNames, fieldValues);

// Saves the document
document.save('ResultSkipData.docx');
{% endhighlight %}
{% endtabs %}