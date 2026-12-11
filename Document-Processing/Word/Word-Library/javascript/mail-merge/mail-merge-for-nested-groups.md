---
title: Mail Merge for nested groups in JavaScript Word | Syncfusion
description: Learn how to perform nested group mail merge in a Word document using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Mail merge for nested groups in JavaScript Word Library

You can perform mail merge for nested groups (hierarchical data) in a Word document using `MailMergeDataTable` and `executeNestedGroup`.

## Execute nested group mail merge

The following code example shows how to execute a nested group mail merge.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, MailMergeDataTable } from '@syncfusion/ej2-docx';

let document = WordDocument.open(data);

// Gets the organization details
const organizationList: Organization[] = getOrganizations();

// Creates an instance of MailMergeDataTable by specifying mail merge group name and collection
const dataTable = new MailMergeDataTable('Organizations', organizationList);

// Performs nested mail merge
document.mailMerge.executeNestedGroup(dataTable);

document.save('Result.docx');

function getOrganizations(): Organization[] {
    const employees1: EmployeeDetails[] = [
        new EmployeeDetails('Thomas Hardy', '1001', '05/27/1996'),
        new EmployeeDetails('Maria Anders', '1002', '04/10/1998')
    ];

    const employees2: EmployeeDetails[] = [
        new EmployeeDetails('Elizabeth Lincoln', '1003', '05/15/1996'),
        new EmployeeDetails('Antonio Moreno', '1004', '04/22/1996')
    ];

    const departments: DepartmentDetails[] = [
        new DepartmentDetails('Marketing', 'Nancy Davolio', employees1),
        new DepartmentDetails('Production', 'Andrew Fuller', employees2)
    ];

    return [
        new Organization('UK Office', '120 Hanover Sq.', 'London', 'WX1 6LT', 'UK', departments)
    ];
}

class Organization {
    constructor(
        public BranchName: string,
        public Address: string,
        public City: string,
        public ZipCode: string,
        public Country: string,
        public Departments: DepartmentDetails[]
    ) {}
}

class DepartmentDetails {
    constructor(
        public DepartmentName: string,
        public Supervisor: string,
        public Employees: EmployeeDetails[]
    ) {}
}

class EmployeeDetails {
    constructor(
        public EmployeeName: string,
        public EmployeeID: string,
        public JoinedDate: string
    ) {}
}
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
let document = ej.docx.WordDocument.open(data);

// Gets the organization details
const organizationList = getOrganizations();

// Creates an instance of MailMergeDataTable by specifying mail merge group name and collection
const dataTable = new ej.docx.MailMergeDataTable('Organizations', organizationList);

// Performs nested mail merge
document.mailMerge.executeNestedGroup(dataTable);

document.save('Result.docx');

function getOrganizations() {
    const employees1 = [
        { EmployeeName: 'Thomas Hardy', EmployeeID: '1001', JoinedDate: '05/27/1996' },
        { EmployeeName: 'Maria Anders', EmployeeID: '1002', JoinedDate: '04/10/1998' }
    ];

    const employees2 = [
        { EmployeeName: 'Elizabeth Lincoln', EmployeeID: '1003', JoinedDate: '05/15/1996' },
        { EmployeeName: 'Antonio Moreno', EmployeeID: '1004', JoinedDate: '04/22/1996' }
    ];

    const departments = [
        { DepartmentName: 'Marketing', Supervisor: 'Nancy Davolio', Employees: employees1 },
        { DepartmentName: 'Production', Supervisor: 'Andrew Fuller', Employees: employees2 }
    ];

    return [
        { BranchName: 'UK Office', Address: '120 Hanover Sq.', City: 'London', ZipCode: 'WX1 6LT', Country: 'UK', Departments: departments }
    ];
}
{% endhighlight %}
{% endtabs %}