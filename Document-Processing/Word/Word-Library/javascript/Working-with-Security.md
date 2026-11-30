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
const document = WordDocument.load(fileStream);

// Encrypts the Word document with a password.
document.encryptDocument('syncfusion');

// Saves the Word document.
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Loads the Word document from stream or file data.
const document = ej.docx.WordDocument.load(fileStream);

// Encrypts the Word document with a password.
document.encryptDocument('syncfusion');

// Saves the Word document.
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Opening the encrypted Word document

The following code example shows how to open an encrypted Word document by providing the password.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an encrypted Word document with password.
const document = WordDocument.load(fileStream, 'password');

// Saves the Word document.
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an encrypted Word document with password.
const document = ej.docx.WordDocument.load(fileStream, 'password');

// Saves the Word document.
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}

## Remove encryption

You can open an encrypted Word document and remove the password encryption from it. The following code example shows how to remove encryption from an encrypted Word document.

{% tabs %}
{% highlight typescript tabtitle="TypeScript" %}
import { WordDocument } from '@syncfusion/ej2-docx';

// Opens an encrypted Word document with password.
const document = WordDocument.load(fileStream, 'password');

// Removes encryption from the Word document.
document.removeEncryption();

// Saves the Word document.
document.save('Result.docx');
{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Opens an encrypted Word document with password.
const document = ej.docx.WordDocument.load(fileStream, 'password');

// Removes encryption from the Word document.
document.removeEncryption();

// Saves the Word document.
document.save('Result.docx');
{% endhighlight %}
{% endtabs %}
