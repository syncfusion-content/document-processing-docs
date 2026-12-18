---
layout: post
title: Document Management in Angular DOCX Editor | Syncfusion
description: Document management in Angular DOCX Editor provides editing restrictions and user permissions to secure document content.
platform: document-processing
control: Document management
documentation: ug
domainurl: ##DomainURL##
---

# Document Management in Angular DOCX Editor

[Angular DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/angular-docx-editor) (Document Editor) provides support for restricting editing. When the protected document includes range permissions, only the unique user or user group is authorized to edit a separate text area.

## Set current user

You can use the `currentUser` property to authorize the current document user by name, email, or user group name.

The following code shows how to set currentUser:

```typescript
this.container.documentEditor.currentUser = 'engineer@mycompany.com';
```

## Highlighting the text area

You can highlight the editable region of the current user using the `userColor` property.

The following code shows how to set userColor.

```typescript
this.container.documentEditor.userColor = '#fff000';
```

You can toggle the highlighting of the editable region using the `highlightEditableRanges` property.

The following code shows how to toggle the highlight editable region value.

```typescript
container.documentEditor.documentEditorSettings.highlightEditableRanges = true;
```

## Restrict editing pane

The Restrict Editing Pane provides the following options to manage the document:
* To apply formatting restrictions to the current document, select the allow formatting check box.
* To apply editing restrictions to the current document, select the read only check box.
* To add users to the current document, select the more users option and add users from the popup dialog.
* To include range permissions to the current document, select parts of the document and choose users who are allowed to freely edit them from the listed check boxes.
* To apply the chosen editing restrictions, click the **YES, START ENFORCING PROTECTION** button. A dialog box displays asking for a password to protect.
* To stop protection, select the **STOP PROTECTION** button. A dialog box displays asking for a password to stop protection.

To show or hide the Restrict Editing Pane from code, use the [showRestrictEditingPane](https://ej2.syncfusion.com/angular/documentation/api/document-editor/index-default#showrestricteditingpane) method. The method returns `void` and takes one optional parameter:

* `show` (`boolean`, optional): Set to `true` to show the pane or `false` to hide it. When `show` is omitted, the pane is shown.

The following code shows how to show and hide the pane with two buttons.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}

import { Component, ViewChild } from '@angular/core';
import { DocumentEditorContainerModule, DocumentEditorContainerComponent, ToolbarService } from '@syncfusion/ej2-angular-documenteditor';

@Component({
    imports: [DocumentEditorContainerModule],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-documenteditorcontainer #document_editor height="600px" style="display:block" [enableToolbar]=true></ejs-documenteditorcontainer>
    <button (click)="showPane()">Show Restrict Editing Pane</button>
    <button (click)="hidePane()">Hide Restrict Editing Pane</button>`,
    providers: [ToolbarService]
})
export class AppComponent {
    @ViewChild('document_editor')
    public container?: DocumentEditorContainerComponent;

    showPane() {
        this.container?.documentEditor.showRestrictEditingPane(true);
    }

    hidePane() {
        this.container?.documentEditor.showRestrictEditingPane(false);
    }
}

{% endhighlight %}
{% endtabs %}

The following code shows the Restrict Editing Pane. To unprotect the document, use the password '123'.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/document-editor/angular/document-editor-container-cs1/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/document-editor/angular/document-editor-container-cs1/src/main.ts %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "/document-processing/samples/document-editor/angular/document-editor-container-cs1" %}

> The Web API hosted link `https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/` utilized in the DOCX Editor's serviceUrl property is intended solely for demonstration and evaluation purposes. For production deployment, please host your own web service with your required server configurations. You can refer and reuse the [GitHub Web Service example](https://github.com/SyncfusionExamples/EJ2-DocumentEditor-WebServices) or [Docker image](https://hub.docker.com/r/syncfusion/word-processor-server) for hosting your own web service and use for the serviceUrl property.

## See also

* [How to protect the document in form filling mode](./form-fields#protect-the-document-in-form-filling-mode)
* [How to protect the document in comments only mode](./comments#protect-the-document-in-comments-only-mode)
* [How to protect the document in track changes only mode](./track-changes#protect-the-document-in-track-changes-only-mode)