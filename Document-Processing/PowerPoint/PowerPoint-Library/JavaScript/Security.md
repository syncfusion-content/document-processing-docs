---
layout: post
title: Security in JavaScript PowerPoint | Syncfusion
description: Learn how to encrypt, decrypt, and write-protect PowerPoint presentations using the Syncfusion JavaScript PowerPoint Library.
platform: document-processing
control: PowerPoint
documentation: ug
keywords: javascript, powerpoint, security, encrypt, decrypt, password, write protection
---

# Security in JavaScript PowerPoint

The Syncfusion JavaScript PowerPoint Library supports protecting a presentation with a password. A presentation can be encrypted so that a password is required to open it, or write-protected so that a password is required to edit it.

## Encrypting with Password

A PowerPoint presentation can be encrypted with a password using the `encrypt()` method. The password must be 1 to 255 characters long. The encryption is applied when the presentation is saved.

The following code example demonstrates how to encrypt a presentation with a password.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array, ArrayBuffer, or base64 string of an .pptx file.
// Opens an existing presentation.
let pptxDoc = await Presentation.open(data);
// Encrypts the presentation with a password.
pptxDoc.encrypt('syncfusion');
// Saves the presentation.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array, ArrayBuffer, or base64 string of an .pptx file.
// Opens an existing presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Encrypts the presentation with a password.
pptxDoc.encrypt('syncfusion');
// Saves the presentation.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

## Decrypting the PowerPoint Presentation

### Opening an Encrypted PowerPoint Presentation

An encrypted presentation can be opened by passing the password as the second argument of `Presentation.open()`. An error is thrown when the password is missing or incorrect.

The following code example demonstrates how to open an encrypted presentation.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array, ArrayBuffer, or base64 string of an encrypted .pptx file.
// Opens an existing encrypted presentation and decrypts it using the provided password.
let pptxDoc = await Presentation.open(data, 'syncfusion');
// Saves the presentation.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array, ArrayBuffer, or base64 string of an encrypted .pptx file.
// Opens an existing encrypted presentation and decrypts it using the provided password.
var pptxDoc = await ej.pptx.Presentation.open(data, 'syncfusion');
// Saves the presentation.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

> **Note:** A presentation opened with a password stays encrypted with the same password when it is saved, until `removeEncryption()` is called.

### Removing the Encryption from a Presentation

The encryption can be removed by calling `removeEncryption()` on the opened presentation. The next save writes a presentation that does not need a password to open.

The following code example demonstrates how to remove the encryption from a presentation.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array, ArrayBuffer, or base64 string of an encrypted .pptx file.
// Opens an existing encrypted presentation and decrypts it using the provided password.
let pptxDoc = await Presentation.open(data, 'syncfusion');
// Removes the encryption from the presentation.
pptxDoc.removeEncryption();
// Saves the presentation.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array, ArrayBuffer, or base64 string of an encrypted .pptx file.
// Opens an existing encrypted presentation and decrypts it using the provided password.
var pptxDoc = await ej.pptx.Presentation.open(data, 'syncfusion');
// Removes the encryption from the presentation.
pptxDoc.removeEncryption();
// Saves the presentation.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}

## Write Protection

Write protection marks a presentation as read-only recommended. PowerPoint asks for the password before it allows editing.

### Setting Write Protection

Write protection is applied to a presentation using the `setWriteProtection()` method. The password must be 1 to 255 characters long. The protection is written when the presentation is saved.

The following code example demonstrates how to set write protection on a new presentation.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation, SlideLayoutType, AutoShapeType } from '@syncfusion/ej2-pptx';

// Creates a new instance for the PowerPoint presentation.
let pptxDoc = Presentation.create();
// Adds a blank slide to the presentation.
let slide = pptxDoc.slides.add({ layout: SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
let shape = slide.shapes.addShape(AutoShapeType.BlockArc, {
    x: 0, y: 0, width: 200, height: 200
});
// Adds a paragraph to the shape.
let paragraph = shape.textBody.addParagraph();
paragraph.addTextPart('welcome');
// Sets the author name.
pptxDoc.builtInProperties.set('creator', 'Syncfusion');
// Sets the write protection for the presentation instance.
pptxDoc.setWriteProtection('MYPASSWORD');
// Saves the presentation.
await pptxDoc.save('Sample.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// Creates a new instance for the PowerPoint presentation.
var pptxDoc = ej.pptx.Presentation.create();
// Adds a blank slide to the presentation.
var slide = pptxDoc.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });
// Adds a shape to the slide. Bounds are in points.
var shape = slide.shapes.addShape(ej.pptx.AutoShapeType.BlockArc, {
    x: 0, y: 0, width: 200, height: 200
});
// Adds a paragraph to the shape.
var paragraph = shape.textBody.addParagraph();
paragraph.addTextPart('welcome');
// Sets the author name.
pptxDoc.builtInProperties.set('creator', 'Syncfusion');
// Sets the write protection for the presentation instance.
pptxDoc.setWriteProtection('MYPASSWORD');
// Saves the presentation.
await pptxDoc.save('Sample.pptx');
{% endhighlight %}
{% endtabs %}

### Removing Write Protection

The `isWriteProtected` property returns whether a presentation is write protected. Write protection is removed using the `removeWriteProtection()` method.

The following code example demonstrates how to remove write protection from a presentation.

{% tabs %}
{% highlight js tabtitle="TypeScript" %}

import { Presentation } from '@syncfusion/ej2-pptx';

// data is a Uint8Array, ArrayBuffer, or base64 string of an .pptx file.
// Opens the PowerPoint presentation.
let pptxDoc = await Presentation.open(data);
// Gets whether the presentation is write protected (read-only recommended).
let writeProtected = pptxDoc.isWriteProtected;
// Checks whether the presentation is write protected.
if (writeProtected) {
    // Removes the write protection for the presentation instance.
    pptxDoc.removeWriteProtection();
}
// Saves the presentation.
await pptxDoc.save('Output.pptx');

{% endhighlight %}
{% highlight javascript tabtitle="JavaScript" %}
// data is a Uint8Array, ArrayBuffer, or base64 string of an .pptx file.
// Opens the PowerPoint presentation.
var pptxDoc = await ej.pptx.Presentation.open(data);
// Gets whether the presentation is write protected (read-only recommended).
var writeProtected = pptxDoc.isWriteProtected;
// Checks whether the presentation is write protected.
if (writeProtected) {
    // Removes the write protection for the presentation instance.
    pptxDoc.removeWriteProtection();
}
// Saves the presentation.
await pptxDoc.save('Output.pptx');
{% endhighlight %}
{% endtabs %}
