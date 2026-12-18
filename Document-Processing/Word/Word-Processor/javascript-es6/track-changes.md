---
layout: post
title: Track Changes in TypeScript DOCX Editor | Syncfusion
description: Track changes in TypeScript DOCX Editor records document modifications and enables reviewers to accept or reject revisions efficiently.
platform: document-processing
control: Track changes
documentation: ug
domainurl: ##DomainURL##
---

# Track Changes in TypeScript DOCX Editor

Track Changes allows you to keep a record of changes or edits made to a document. You can then choose to accept or reject the modifications. It is a useful tool for managing changes made by several reviewers to the same document. If the track changes option is enabled, all editing operations are preserved as revisions in the [JavaScript (ES6) DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/javascript-docx-editor) (Document Editor).

Starting from v35.1.xx, the default value of table row insertion and deletion colors are changed based on author. To retain the previous static colors, add the following code.

```ts
container.documentEditorSettings.revisionSettings = {
        insertRevisionColor: 'byAuthor',
        deleteRevisionColor: 'byAuthor',
        insertedRowColor: '#0078D4', 
        deletedRowColor: '#E3008C' 
      };
```

## Enable track changes

The following example demonstrates how to enable track changes.

```ts
let container: DocumentEditorContainer = new DocumentEditorContainer({
  enableTrackChanges: true,
});
container.appendTo('#container');
```

N> Track changes are document-level settings. When opening a document, if the document does not have track changes enabled, then `enableTrackChanges` will be disabled even if you set `enableTrackChanges: true` in the initial rendering. If you want to enable track changes for all documents, we recommend enabling track changes in the `documentChange` event.

```ts
container.documentChange = (): void => {
  if (container !== null) {
    container.documentEditor.enableTrackChanges = true;
  }
};
```

## Show or hide revisions pane

The revisions pane lists the tracked changes in the document. Use the [showRevisions](https://ej2.syncfusion.com/documentation/api/document-editor/index-default#showrevisions) property to show or hide it. It is a boolean property, and its default value is `false`.

`showRevisions` only shows or hides the pane. It does not turn tracking on; use [enableTrackChanges](https://ej2.syncfusion.com/documentation/api/document-editor/index-default#enabletrackchanges) for that. When `showRevisions` is set to `false` while the comments pane is open and the document has comments, the comments pane is shown instead. The revisions pane is also hidden when the editor is read-only or the document is protected.

The following example shows the revisions pane when the editor is initialized.

```ts
let documentEditor: DocumentEditor = new DocumentEditor({ enableTrackChanges: true, showRevisions: true });
documentEditor.appendTo('#DocumentEditor');
```

The following example code toggles the revisions pane at runtime.

```ts

import { DocumentEditorContainer, Toolbar } from '@syncfusion/ej2-documenteditor';
DocumentEditorContainer.Inject(Toolbar);
let container: DocumentEditorContainer = new DocumentEditorContainer({
  enableTrackChanges: true,
});
container.serviceUrl = 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/';
container.appendTo('#container');
container.documentEditor.showRevisions = true; // To show revisions pane
container.documentEditor.showRevisions = false; // To hide revisions pane

```

N> The Web API hosted link `https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/` utilized in the DOCX Editor's serviceUrl property is intended solely for demonstration and evaluation purposes. For production deployment, please host your own web service with your required server configurations. You can refer and reuse the [GitHub Web Service example](https://github.com/SyncfusionExamples/EJ2-DocumentEditor-WebServices) or [Docker image](https://hub.docker.com/r/syncfusion/word-processor-server) for hosting your own web service and use for the serviceUrl property.

## Get all tracked revisions

The following example demonstrates how to get all tracked revisions from the current document.

 

```ts
let container: DocumentEditorContainer = new DocumentEditorContainer({
  enableTrackChanges: true,
});
container.appendTo('#container');
/**
 * Get revisions from the current document
 */
let revisions : RevisionCollection = container.documentEditor.revisions;
```



## Accept or Reject all changes programmatically

The following example demonstrates how to accept or reject all changes.

 

```ts
let container: DocumentEditorContainer = new DocumentEditorContainer({
  enableTrackChanges: true,
});
container.appendTo('#container');
/**
 * Get revisions from the current document
 */
let revisions : RevisionCollection = container.documentEditor.revisions;

/**
 * Accept all tracked changes
 */
revisions.acceptAll();

/**
 * Reject all tracked changes
 */
revisions.rejectAll();
```



## Accept or reject a specific revision

The following example demonstrates how to accept or reject a specific revision in the DOCX Editor.

 

```ts
/**
 * Get revisions from the current document
 */
let revisions : RevisionCollection = container.documentEditor.revisions;
/**
 * Accept specific changes
 */
revisions.get(0).accept();
/**
 * Reject specific changes
 */
revisions.get(1).reject();
```


## Navigate between the tracked changes

The following example demonstrates how to navigate tracked revisions programmatically.

 

```ts

import { DocumentEditorContainer, Toolbar } from '@syncfusion/ej2-documenteditor';
DocumentEditorContainer.Inject(Toolbar);
let container: DocumentEditorContainer = new DocumentEditorContainer({
  enableTrackChanges: true,
});
container.appendTo('#container');
/**
 * Navigate to next tracked change from the current selection.
 */
container.documentEditor.selection.navigateNextRevision();

/**
 * Navigate to previous tracked change from the current selection.
 */
container.documentEditor.selection.navigatePreviousRevision();
```
## Custom Colors for Track Changes

You can set an array of colors to show track changes such as insertions and deletions in the DOCX editor by configuring the [`revisionColors`](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings#revisioncolors) property in [RevisionSettings](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings). Each author is assigned a color in order: the first author gets the first color, the second author gets the next, and so on. If there are more authors than colors, the assignment starts again from the beginning of the array.

The following example illustrates how to set the color order for track changes in the DOCX Editor

```ts
container.documentEditorSettings.revisionSettings.revisionColors = [
  '#0e76b1',
  '#bb00ff',
  '#c14f16'
];
```

## Set colors for revision types

By default, the DOCX Editor uses author-based colors for tracked changes. You can also customize colors for specific revision types, such as inserted content, deleted content, inserted table rows, and deleted table rows by configuring the corresponding properties in [RevisionSettings](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings):

- [`insertRevisionColor`](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings#insertrevisioncolor): Sets the color for inserted content.
- [`deleteRevisionColor`](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings#deleterevisioncolor): Sets the color for deleted content.
- [`insertedRowColor`](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings#insertedrowcolor): Sets the background color for inserted table rows.
- [`deletedRowColor`](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings#deletedrowcolor): Sets the background color for deleted table rows.
 
The following example shows how to customize revision type colors instead of using the default author-based colors.
 
```ts
let container: DocumentEditorContainer = new DocumentEditorContainer({
      enableToolbar: true,
      enableTrackChanges: true,
      height: '590px',
      // Use the following service URL only for demo purposes
      serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/'
    });

    container.documentEditorSettings.revisionSettings = {
      insertRevisionColor: '#22C55E',
      deleteRevisionColor: '#EF4444',
      insertedRowColor: '#f6fa06',
      deletedRowColor: '#3a02bb'
    };
```
N> 1. These settings only affect how revisions are displayed in the DOCX Editor and are not stored in the document.
N> 2. By default, all revision types use author-specific colors ('byAuthor').

## Filter changes by user

In the DOCX Editor, the built-in review panel supports filtering changes based on the user.

![Track changes](images/track-changes.png)

## Custom metadata along with author

The DOCX Editor provides options to customize revisions using [`revisionSettings`](https://ej2.syncfusion.com/documentation/api/document-editor/documenteditorsettingsmodel#revisionsettings). The [`customData`](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings#customdata) property allows you to attach additional metadata to tracked revisions in the Word Processor. This metadata can represent roles, tags, or any custom identifier for the revision. To display this metadata along with the author name in the Track Changes pane, you must enable the [`showCustomDataWithAuthor`](https://ej2.syncfusion.com/documentation/api/document-editor/revisionsettings#showcustomdatawithauthor) property.

The following example code illustrates how to enable and update custom metadata for track changes revisions.

```ts
import { DocumentEditorContainer, Toolbar } from '@syncfusion/ej2-documenteditor';
let container: DocumentEditorContainer = new DocumentEditorContainer({
  height: '590px',
  serviceUrl: 'hostUrl',
  enableTrackChanges: true,
  documentEditorSettings: {
    revisionSettings: { customData: "Developer", showCustomDataWithAuthor: true }}
});
DocumentEditorContainer.Inject(Toolbar);
container.appendTo('#container');
```

The Track Changes pane will display the author name along with the custom metadata, as shown in the screenshot below.

![Custom metadata along with author](images/track-changes-customData.png)

N> When you export the document as SFDT, the customData value is stored in the revision collection. When you reopen the SFDT, the custom data is automatically restored and displayed in the Track Changes pane. Other than SFDT export (e.g. DOCX and other), the customData is not preserved, as it is specific to the DOCX Editor component.

## Protect the document in track changes only mode

DOCX Editor provides support for protecting the document with `RevisionsOnly` protection. In this protection, all the users are allowed to view the document and do their corrections, but they cannot accept or reject any tracked changes in the document. Later, the author can view their corrections and accept or reject the changes.

DOCX Editor provides an option to protect and unprotect document using [`enforceProtection`](https://ej2.syncfusion.com/documentation/api/document-editor/editor#enforceprotection) and [`stopProtection`](https://ej2.syncfusion.com/documentation/api/document-editor/editor#stopprotection) API.

The following example code illustrates how to enforce and stop protection in Document editor container.

 

```ts

import { DocumentEditorContainer, Toolbar } from '@syncfusion/ej2-documenteditor';
DocumentEditorContainer.Inject(Toolbar);
let container: DocumentEditorContainer = new DocumentEditorContainer({
  enableToolbar: true,
  height: '590px',
});
container.serviceUrl = 'http://localhost:5000/api/documenteditor/';
container.appendTo('#container');

//enforce protection
container.documentEditor.editor.enforceProtection('123', 'RevisionsOnly');

//stop the document protection
container.documentEditor.editor.stopProtection('123');
```

Tracked changes only protection can be enabled in UI by using [Restrict Editing pane](./document-management#restrict-editing-pane)

![Enable track changes only protection](images/tracked-changes.png)

N> In the `enforceProtection` method, the first parameter denotes the password and the second parameter denotes the protection type. Possible values of the protection type are `NoProtection | ReadOnly | FormFieldsOnly | CommentsOnly | RevisionsOnly`. In the `stopProtection` method, the parameter denotes the password.

## Events

DocumentEditor provides [beforeAcceptRejectChanges](https://ej2.syncfusion.com/documentation/api/document-editor-container#beforeacceptrejectchanges) event, which is triggered before a tracked content is accepted or rejected. This event provides an opportunity to perform custom logic before accepting or rejecting changes. The event handler receives the [RevisionActionEventArgs](https://ej2.syncfusion.com/documentation/api/document-editor/revisionActionEventArgs) object as an argument, which allows access to information about the tracked content.

To demonstrate a specific use case, let's consider an example where we want to restrict the accept and reject changes functionality based on the author name. The following code snippet illustrates how to allow only the author of the tracked content to accept or reject changes:

 

```ts

import { DocumentEditorContainer, Toolbar } from '@syncfusion/ej2-documenteditor';
DocumentEditorContainer.Inject(Toolbar);
let container: DocumentEditorContainer = new DocumentEditorContainer({ 
  beforeAcceptRejectChanges: beforeAcceptRejectChanges.bind(this),
  enableToolbar: true,
  height: '590px',
  currentUser: 'Hary'
});
container.appendTo('#container');

// Event gets triggered before accepting/rejecting changes
function beforeAcceptRejectChanges(args : RevisionActionEventArgs) : void {
  // Check the author of the revision and current user are different
  if (args.author !== container.currentUser) {
    // Cancel the accept/reject action
    args.cancel = true;
  }
}
```

## Online demo

Explore how to track and review changes in Word documents using the JavaScript DOCX Editor in this live demo [here](https://document.syncfusion.com/demos/docx-editor/javascript/#/material3/document-editor/track-changes.html).

## Frequently Asked Questions

### Why are custom track changes colors not preserved in the exported document?

Custom track changes colors are not stored in document formats. The Document Editor provides custom track changes colors as an editor-only feature. After export, track changes colors are determined by the application used to open the document.
