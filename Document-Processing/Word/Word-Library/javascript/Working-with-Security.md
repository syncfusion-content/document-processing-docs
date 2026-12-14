---
title: Word Document Protection in JavaScript Word | Syncfusion
description: Learn how to encrypt, open encrypted documents, and remove encryption from Word documents using the Syncfusion JavaScript Word library.
platform: document-processing
control: Word Library
documentation: UG
---

# Word Document Protection in JavaScript Word Library

You can encrypt a Word document with a password to restrict unauthorized access, open password-protected documents, and remove encryption when it is no longer required.

## Encrypting with a password

The following code example shows how to encrypt a Word document with a password.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Loads the Word document from stream or file data.
let document = WordDocument.open(data);

// Encrypts the Word document with a password.
document.encryptDocument('syncfusion');

// Saves the Word document.
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Loads the Word document from stream or file data.
let document = ej.docx.WordDocument.open(data);

// Encrypts the Word document with a password.
document.encryptDocument('syncfusion');

// Saves the Word document.
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Opening the encrypted Word document

The following code example shows how to open an encrypted Word document by providing the password.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an encrypted Word document with password.
let document = WordDocument.open(data, 'password');

// Saves the Word document.
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an encrypted Word document with password.
let document = ej.docx.WordDocument.open(data, 'password');

// Saves the Word document.
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Remove encryption

You can open an encrypted Word document and remove the password encryption from it. The following code example shows how to remove encryption from an encrypted Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an encrypted Word document with password.
let document = WordDocument.open(data, 'password');

// Removes encryption from the Word document.
document.removeEncryption();

// Saves the Word document.
document.save('Output.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an encrypted Word document with password.
let document = ej.docx.WordDocument.open(data, 'password');

// Removes encryption from the Word document.
document.removeEncryption();

// Saves the Word document.
document.save('Output.docx');
{% endhighlight %}
{% endtabs %}

## Protecting a Word document from editing

You can protect a Word document from editing with a password and restrict the changes that users can make. The following code example shows how to protect a document so that users can modify only form fields.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ProtectionType } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Set protection with a password. Only form fields can be modified.
document.protect(ProtectionType.AllowOnlyFormFields, 'password');

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Set protection with a password. Only form fields can be modified.
document.protect(ej.docx.ProtectionType.AllowOnlyFormFields, 'password');

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Editable ranges

An editable range marks a part of a protected document that users can still edit. An editable range starts with an `EditableRangeStart` item and ends with an `EditableRangeEnd` item.

### Add an editable range

The following code example shows how to add an editable range to a read-only document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ProtectionType } from '@syncfusion/ej2-docx';

// Create a Word document
let document = WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'Adventure Works Cycles, the fictitious company on which the AdventureWorks '
);

// Add an editable range to the paragraph
let editableRangeStart = paragraph.appendEditableRangeStart();
paragraph.appendText(
    'sample databases are based, is a large, multinational manufacturing company.'
);
paragraph.appendEditableRangeEnd(editableRangeStart);

// Set protection with a password to allow read-only access
document.protect(ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('EditableRange.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a Word document
let document = ej.docx.WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'Adventure Works Cycles, the fictitious company on which the AdventureWorks '
);

// Add an editable range to the paragraph
let editableRangeStart = paragraph.appendEditableRangeStart();
paragraph.appendText(
    'sample databases are based, is a large, multinational manufacturing company.'
);
paragraph.appendEditableRangeEnd(editableRangeStart);

// Set protection with a password to allow read-only access
document.protect(ej.docx.ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('EditableRange.docx');
{% endhighlight %}
{% endtabs %}

### Retrieve the ID of an editable range

The following code example shows how to get the ID of an editable range.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ProtectionType } from '@syncfusion/ej2-docx';

// Create a Word document
let document = WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'Adventure Works Cycles, the fictitious company on which the AdventureWorks '
);

// Add an editable range to the paragraph
let editableRangeStart = paragraph.appendEditableRangeStart();
paragraph.appendText(
    'sample databases are based, is a large, multinational manufacturing company.'
);
paragraph.appendEditableRangeEnd(editableRangeStart);

// Retrieve the editable range ID
let editableRangeId: string = editableRangeStart.id;

// Set protection with a password to allow read-only access
document.protect(ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('EditableRange.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a Word document
let document = ej.docx.WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'Adventure Works Cycles, the fictitious company on which the AdventureWorks '
);

// Add an editable range to the paragraph
let editableRangeStart = paragraph.appendEditableRangeStart();
paragraph.appendText(
    'sample databases are based, is a large, multinational manufacturing company.'
);
paragraph.appendEditableRangeEnd(editableRangeStart);

// Retrieve the editable range ID
let editableRangeId = editableRangeStart.id;

// Set protection with a password to allow read-only access
document.protect(ej.docx.ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('EditableRange.docx');
{% endhighlight %}
{% endtabs %}

### Find an editable range

The following code example shows how to find an editable range by its ID.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Get the editable range by ID
let editableRange = document.editableRanges.findById('0')!;

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Get the editable range by ID
let editableRange = document.editableRanges.findById('0');

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

### Remove an editable range

You can remove an editable range by passing the range instance, or by passing its index. The following code example shows how to remove an editable range by instance.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Get the editable range by ID
let editableRange = document.editableRanges.findById('0')!;

// Remove the editable range
document.editableRanges.remove(editableRange);

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Get the editable range by ID
let editableRange = document.editableRanges.findById('0');

// Remove the editable range
document.editableRanges.remove(editableRange);

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

The following code example shows how to remove an editable range by index.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Remove the editable range at index 1
document.editableRanges.removeAt(1);

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Remove the editable range at index 1
document.editableRanges.removeAt(1);

// Save the Word document
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

### Editing permission

You can restrict an editable range to a group of users or to a single user.

#### Group permission

The following code example shows how to allow everyone to edit an editable range.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ProtectionType, EditorType } from '@syncfusion/ej2-docx';

// Create a Word document
let document = WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'Adventure Works Cycles, the fictitious company on which the AdventureWorks '
);

// Add an editable range to the paragraph
let editableRangeStart = paragraph.appendEditableRangeStart();

// Set the editor group
editableRangeStart.editorGroup = EditorType.Everyone;
paragraph.appendText(
    'sample databases are based, is a large, multinational manufacturing company.'
);
paragraph.appendEditableRangeEnd(editableRangeStart);

// Set protection with a password to allow read-only access
document.protect(ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('EditableRange_editPermission.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a Word document
let document = ej.docx.WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'Adventure Works Cycles, the fictitious company on which the AdventureWorks '
);

// Add an editable range to the paragraph
let editableRangeStart = paragraph.appendEditableRangeStart();

// Set the editor group
editableRangeStart.editorGroup = ej.docx.EditorType.Everyone;
paragraph.appendText(
    'sample databases are based, is a large, multinational manufacturing company.'
);
paragraph.appendEditableRangeEnd(editableRangeStart);

// Set protection with a password to allow read-only access
document.protect(ej.docx.ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('EditableRange_editPermission.docx');
{% endhighlight %}
{% endtabs %}

#### Single user permission

The following code example shows how to allow a single user to edit an editable range.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, ProtectionType } from '@syncfusion/ej2-docx';

// Create a Word document
let document = WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'Adventure Works Cycles, the fictitious company on which the AdventureWorks '
);

// Add an editable range to the paragraph
let editableRangeStart = paragraph.appendEditableRangeStart();

// Set the single user
editableRangeStart.singleUser = 'user@domain.com';
paragraph.appendText(
    'sample databases are based, is a large, multinational manufacturing company.'
);
paragraph.appendEditableRangeEnd(editableRangeStart);

// Set protection with a password to allow read-only access
document.protect(ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('EditableRange_editSinglePermission.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Create a Word document
let document = ej.docx.WordDocument.create();
let paragraph = document.lastParagraph;

// Append text to the paragraph
paragraph.appendText(
    'Adventure Works Cycles, the fictitious company on which the AdventureWorks '
);

// Add an editable range to the paragraph
let editableRangeStart = paragraph.appendEditableRangeStart();

// Set the single user
editableRangeStart.singleUser = 'user@domain.com';
paragraph.appendText(
    'sample databases are based, is a large, multinational manufacturing company.'
);
paragraph.appendEditableRangeEnd(editableRangeStart);

// Set protection with a password to allow read-only access
document.protect(ej.docx.ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('EditableRange_editSinglePermission.docx');
{% endhighlight %}
{% endtabs %}

### Add an editable range in a table

The following code example shows how to add an editable range that spans rows of a table and applies to a single column.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument, Table, Paragraph, EditableRangeStart, EditorType, ProtectionType } from '@syncfusion/ej2-docx';

// Open an existing Word document
let document = WordDocument.open(data);

// Access the first table in the first section of the document
let table = document.sections[0].tables[0] as Table;

// Access the paragraph in the third row and third column of the table
let paragraph = table.rows[2].cells[2].items[0] as Paragraph;

// Create a new editable range start for the table cell paragraph
let editableRangeStart = new EditableRangeStart(document);

// Insert the editable range start at the beginning of the paragraph
paragraph.items.insert(0, editableRangeStart);

// Allow everyone to edit the range
editableRangeStart.editorGroup = EditorType.Everyone;

// Apply the editable range to the second column only
editableRangeStart.firstColumn = 1;
editableRangeStart.lastColumn = 1;

// Access the paragraph in the sixth row and third column
paragraph = table.rows[5].cells[2].items[0] as Paragraph;

// Append an editable range end to close the editable region
paragraph.appendEditableRangeEnd();

// Set protection with a password and allow only reading
document.protect(ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('AddRangeInTableResult.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Open an existing Word document
let document = ej.docx.WordDocument.open(data);

// Access the first table in the first section of the document
let table = document.sections[0].tables[0];

// Access the paragraph in the third row and third column of the table
let paragraph = table.rows[2].cells[2].items[0];

// Create a new editable range start for the table cell paragraph
let editableRangeStart = new ej.docx.EditableRangeStart(document);

// Insert the editable range start at the beginning of the paragraph
paragraph.items.insert(0, editableRangeStart);

// Allow everyone to edit the range
editableRangeStart.editorGroup = ej.docx.EditorType.Everyone;

// Apply the editable range to the second column only
editableRangeStart.firstColumn = 1;
editableRangeStart.lastColumn = 1;

// Access the paragraph in the sixth row and third column
paragraph = table.rows[5].cells[2].items[0];

// Append an editable range end to close the editable region
paragraph.appendEditableRangeEnd();

// Set protection with a password and allow only reading
document.protect(ej.docx.ProtectionType.AllowOnlyReading, 'password');

// Save the Word document
document.save('AddRangeInTableResult.docx');
{% endhighlight %}
{% endtabs %}
