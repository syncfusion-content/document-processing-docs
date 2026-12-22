---
layout: post
title: Document Management in TypeScript DOCX Editor | Syncfusion
description: Document management in TypeScript DOCX Editor provides editing restrictions and user permissions to secure document content.
platform: document-processing
control: Document Management
documentation: ug
domainurl: ##DomainURL##
---

# Document Management in TypeScript DOCX Editor

[TypeScript DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/javascript-docx-editor) (Document Editor) provides support to restrict editing. When the protected document includes range permission, a unique user or user group is authorized to edit a separate text area.

## Set current user

You can use the `currentUser` property to authorize the current document user by name, email, or user group name.

The following code shows how to set currentUser.

```ts
documentEditor.currentUser = 'engineer@mycompany.com';
```

## Customize highlight color of text area

You can highlight the editable region of the current user using the `userColor` property.

The following code shows how to set userColor.

```ts
documentEditor.userColor = '#fff000';
```

## Highlighting the editable text area

You can toggle the highlighting of the editable region value using the "highlightEditableRanges" property.

The following code shows how to toggle the highlight editable region value.

```typescript
documentEditor.documentEditorSettings.highlightEditableRanges = true; 
```

## Restrict Editing Pane

The Restrict Editing Pane provides the following options to manage the document:
* To apply formatting restrictions to the current document, select the allow formatting check box.
* To apply editing restrictions to the current document, select the read only check box.
* To add users to the current document, select the more users option and add a user from the popup dialog.
* To add range permission to the current document, select parts of the document and choose users who are allowed to freely edit them from the listed check boxes.
* To apply the chosen editing restrictions, click the **YES, START ENFORCING PROTECTION** button. A dialog box displays asking for a password to protect.
* To stop protection, select the **STOP PROTECTION** button. A dialog box displays asking for a password to stop protection.

To show or hide the Restrict Editing Pane from code, use the [showRestrictEditingPane](https://ej2.syncfusion.com/javascript/documentation/api/document-editor/index-default#showrestricteditingpane) method. The method returns `void` and takes one optional parameter:

* `show` (`boolean`, optional): Set to `true` to show the pane or `false` to hide it. When `show` is omitted, the pane is shown.

The following code shows how to show and hide the pane with two buttons.

{% tabs %}
{% highlight html tabtitle="index.html" %}

<button id="show">Show Restrict Editing Pane</button>
<button id="hide">Hide Restrict Editing Pane</button>
<div id="container"></div>

{% endhighlight %}
{% highlight js tabtitle="index.js" %}

import { DocumentEditorContainer, Toolbar,Ribbon } from '@syncfusion/ej2-documenteditor';
DocumentEditorContainer.Inject(Toolbar, Ribbon);

let container = new DocumentEditorContainer({ height: '600px', enableToolbar: true, toolbarMode: 'Ribbon' });
container.appendTo('#container');

document.getElementById('show').onclick = () => container.documentEditor.showRestrictEditingPane(true);
document.getElementById('hide').onclick = () => container.documentEditor.showRestrictEditingPane(false);

{% endhighlight %}
{% endtabs %}

The following code shows the Restrict Editing Pane. To unprotect the document, use the password '123'.

 

 {% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/document-editor/javascript-es6/data-protection-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/document-editor/javascript-es6/data-protection-cs1/index.html %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/document-editor/javascript-es6/data-protection-cs1" %}

## See Also

* [How to protect the document in form filling mode](./form-fields#protect-the-document-in-form-filling-mode)
* [How to protect the document in comments only mode](./comments#protect-the-document-in-comments-only-mode)
* [How to protect the document in track changes only mode](./track-changes#protect-the-document-in-track-changes-only-mode)
