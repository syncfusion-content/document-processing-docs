---
layout: post
title: Track Changes in React DOCX Editor | Syncfusion
description: Track changes in React DOCX Editor records document modifications and enables reviewers to accept or reject revisions efficiently.
control: Track changes 
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Track Changes in React DOCX Editor

[React DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/react-docx-editor) (Document Editor) supports Track Changes functionality, which allows you to keep a record of changes or edits made to a document. You can then choose to accept or reject these modifications. It is a useful tool for managing changes made by several reviewers to the same document. When the Track Changes option is enabled, all editing operations are preserved as revisions.

Starting from v35.1.xx, the default value of table row insertion and deletion colors are changed based on author. To retain the previous static colors, add the following code.

```typescript
container.documentEditorSettings.revisionSettings = {
        insertRevisionColor: 'byAuthor',
        deleteRevisionColor: 'byAuthor',
        insertedRowColor: '#0078D4', 
        deletedRowColor: '#E3008C' 
      };
```

## Enable Track changes

Track Changes can be enabled using the [enableTrackChanges](https://ej2.syncfusion.com/react/documentation/api/document-editor-container/index-default#enabletrackchanges) property. When enabled, all editing operations are recorded and preserved as revisions in the DOCX Editor.

The following example demonstrates how to enable track changes.

{% tabs %}
{% highlight ts tabtitle="TS" %}

import { createRoot } from 'react-dom/client';
import './index.css';
import * as React from 'react';

import { DocumentEditorContainerComponent, Toolbar } from '@syncfusion/ej2-react-documenteditor';

DocumentEditorContainerComponent.Inject(Toolbar);
let documenteditor;
function App() {
    return (
        <DocumentEditorContainerComponent
            id="container"
            height="590px"
            ref={(scope) => {
                documenteditor = scope;
            }}
            // Use the following service URL only for demo purposes
            serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
            enableToolbar={true}
            enableTrackChanges={true}
        />
    );
}
export default App;
createRoot(document.getElementById('sample')).render(<App />);

{% endhighlight %}
{% endtabs %}

N> Track changes are document-level settings. When opening a document, if the document does not have track changes enabled, then `enableTrackChanges` will be disabled even if you set `enableTrackChanges: true` in the initial rendering. If you want to enable track changes for all documents, we recommend enabling track changes in the `documentChange` event. 

The following example demonstrates how to enable track changes for the all the document while opening.

{% tabs %}
{% highlight ts tabtitle="TS" %}

container.current.documentChange = () => {
      if (container.current !== null) {
        container.current.documentEditor.enableTrackChanges = true;
      }
    };

{% endhighlight %}
{% endtabs %}

## Show or hide revisions pane

The revisions pane lists the tracked changes in the document. Use the [showRevisions](https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default#showrevisions) property to show or hide it. It is a boolean property, and its default value is `false`.

`showRevisions` only shows or hides the pane. It does not turn tracking on; use [enableTrackChanges](https://ej2.syncfusion.com/react/documentation/api/document-editor/index-default#enabletrackchanges) for that. When `showRevisions` is set to `false` while the comments pane is open and the document has comments, the comments pane is shown instead. The revisions pane is also hidden when the editor is read-only or the document is protected.

The following example shows the revisions pane when the editor is initialized.

```ts
<DocumentEditorComponent enableTrackChanges={true} showRevisions={true} height={'330px'} />
```

The following example code toggles the revisions pane at runtime.

{% tabs %}
{% highlight ts tabtitle="TS" %}

import { createRoot } from 'react-dom/client';
import * as React from 'react';
import {
    DocumentEditorContainerComponent,
    Toolbar,
} from '@syncfusion/ej2-react-documenteditor';

// Inject the required modules
DocumentEditorContainerComponent.Inject(Toolbar);

function App() {
    let container = null;

    React.useEffect(() => {
        if (container != null) {
            container.documentEditor.showRevisions = true; // To show revisions pane
            container.documentEditor.showRevisions = false; // To hide revisions pane
        }
    }, [container]); // Re-run the effect when the container is initialized

    return (
        <div>
            <DocumentEditorContainerComponent
                id="container"
                ref={(scope) => {
                    container = scope; // Assign the container ref
                }}
                height={'590px'}
                // Use the following service URL only for demo purposes
                serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
                enableToolbar={true}
                enableTrackChanges={true}
            />
        </div>
    );
}

export default App;

// Render the App component into the sample div
createRoot(document.getElementById('sample')).render(<App />);

{% endhighlight %}
{% endtabs %}

N> The hosted Web API URL is for demo and evaluation purposes only. For production, host your own web service using the [GitHub Web Service example](https://github.com/SyncfusionExamples/EJ2-Document-Editor-Web-Services) or the [Docker image](https://hub.docker.com/r/syncfusion/word-processor-server).

## Get all tracked revisions

Use the [revisions collection](https://ej2.syncfusion.com/documentation/api/document-editor/revisioncollection) on the DOCX Editor instance to retrieve all tracked revisions from the current document.

The following example demonstrates how to get all tracked revisions from the current document.

{% tabs %}
{% highlight ts tabtitle="TS" %}

<DocumentEditorComponent id="container" ref={(scope) => { documenteditor = scope; }} enableTrackChanges={true}/>
/**
 * Get revisions from the current document
 */
let revisions : RevisionCollection = documentEditor.revisions;

{% endhighlight %}
{% endtabs %}

## Accept or reject all changes

Use `acceptAll()` or `rejectAll()` to apply or discard every tracked change at once, without reviewing each individually.

The following example demonstrates how to accept or reject all changes.

{% tabs %}
{% highlight ts tabtitle="TS" %}

<DocumentEditorComponent id="container" ref={(scope) => { documenteditor = scope; }} enableTrackChanges={true} />
/**
 * Get revisions from the current document
 */
let revisions: RevisionCollection = documentEditor.revisions;
/**
 * Accept all tracked changes
 */
revisions.acceptAll();
/**
 * Reject all tracked changes
 */
revisions.rejectAll();

{% endhighlight %}
{% endtabs %}

## Accept or reject a specific revision

Use `accept()` or `reject()` on a specific revision to apply or discard that edit individually.

The following example demonstrates how to accept or reject a specific revision in the DOCX Editor.

{% tabs %}
{% highlight ts tabtitle="TS" %}

/**
 * Get revisions from the current document
 */
let revisions: RevisionCollection = documentEditor.revisions;
/**
 * Accept specific changes
 */
revisions.get(0).accept();
/**
 * Reject specific changes
 */
revisions.get(1).reject();

{% endhighlight %}
{% endtabs %}

## Navigate between the tracked changes

Use `navigateNextRevision()` and `navigatePreviousRevision()` to move the selection to the next or previous tracked change.

The following example demonstrates how to navigate through tracked revisions programmatically.

{% tabs %}
{% highlight ts tabtitle="TS" %}

/**
 * Navigate to next tracked change from the current selection.
 */
this.container.documentEditor.selection.navigateNextRevision();
/**
 * Navigate to previous tracked change from the current selection.
 */
this.container.documentEditor.selection.navigatePreviousRevision();

{% endhighlight %}
{% endtabs %}

## Custom metadata along with author

The DOCX Editor allows customizing revisions using [revisionSettings](https://ej2.syncfusion.com/react/documentation/api/document-editor/documenteditorsettingsmodel#revisionsettings). The [customData](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings#customdata) property allows attaching additional metadata to tracked revisions. This metadata can represent roles, tags, or any custom identifier for a revision. To display this metadata along with the author name in the Track Changes pane, the [showCustomDataWithAuthor](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings#showcustomdatawithauthor) property must be enabled.

The following example illustrates how to enable and update custom metadata for track changes revisions.

{% tabs %}
{% highlight ts tabtitle="TS" %}

import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    DocumentEditorContainerComponent,
    Toolbar,
} from '@syncfusion/ej2-react-documenteditor';

DocumentEditorContainerComponent.Inject(Toolbar);
function App() {
    let container;
    let settings = { revisionSettings: { customData: 'Developer', showCustomDataWithAuthor: true } };
    return (
        <DocumentEditorContainerComponent
            id="container"
            ref={(scope) => {
                container = scope;
            }}
            height={'590px'}
            serviceUrl="HostUrl"
            enableTrackChanges={true}
            documentEditorSettings={settings}
        />
    );
}
export default App;
ReactDOM.render(<App />, document.getElementById('sample'));

{% endhighlight %}
{% endtabs %}

The Track Changes pane will display the author name along with the custom metadata, as shown in the screenshot below.

![Custom metadata along with author in track changes pane](./images/custom-metadata-author-trackchanges.png)

N> When the document is exported as SFDT, the `customData` value is stored in the revision collection. Upon reopening the SFDT, the custom data is automatically restored and displayed in the Track Changes pane. In formats other than SFDT (such as DOCX and others), the `customData` is not preserved, as it is specific to the DOCX Editor component.

## Restrict accept or reject by author

Restrict accepting or rejecting changes by author name.

The following example demonstrates how to restrict an author from accepting or rejecting changes.

{% tabs %}
{% highlight ts tabtitle="TS" %}

import { createRoot } from 'react-dom/client';
import * as React from 'react';
import {
    DocumentEditorContainerComponent,
    Toolbar,
} from '@syncfusion/ej2-react-documenteditor';
DocumentEditorContainerComponent.Inject(Toolbar);
function App() {
    let container = DocumentEditorContainerComponent;
    // Event gets triggered before accepting/rejecting changes
    const beforeAcceptRejectChanges = (args) => {
        // Check the author of the revision
        if (args.author !== 'Hary') {
            // Cancel the accept/reject action
            args.cancel = true;
        }
    };
    return (
        <div>
            <DocumentEditorContainerComponent
                id="container"
                ref={(scope) => {
                    container = scope;
                }}
                height={'590px'}
                serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
                enableToolbar={true}
                enableTrackChanges={true}
                beforeAcceptRejectChanges={beforeAcceptRejectChanges}
            />
        </div>
    );
}
export default App;
createRoot(document.getElementById('sample')).render(<App />);

{% endhighlight %}
{% endtabs %}

## Custom Colors for Track Changes

You can set an array of colors to show track changes such as insertions and deletions in the DOCX editor by configuring the [`revisionColors`](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings#revisioncolors) property in [RevisionSettings](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings). Each author is assigned a color in order: the first author gets the first color, the second author gets the next, and so on. If there are more authors than colors, the assignment starts again from the beginning of the array.

The following example illustrates how to set the color order for track changes in the DOCX Editor

```typescript
import { useRef, useEffect } from 'react';
import {
  DocumentEditorContainerComponent,
  Toolbar,
  Inject
} from '@syncfusion/ej2-react-documenteditor';

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      // Access the underlying DocumentEditor instance
      const editorSettings = containerRef.current.documentEditorSettings;

      // Update revision colors dynamically
      editorSettings.revisionSettings.revisionColors = [
        '#0000ff',
        '#bb00ff',
        '#c14f16'
      ];
    }
  }, []);

  return (
    <DocumentEditorContainerComponent
      ref={containerRef}
      height={'590px'}
      enableToolbar={true}
      serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
    >
      <Inject services={[Toolbar]} />
    </DocumentEditorContainerComponent>
  );
}

export default App;
```

## Set colors for revision types

By default, the DOCX Editor uses author-based colors for tracked changes. You can also customize colors for specific revision types, such as inserted content, deleted content, inserted table rows, and deleted table rows by configuring the corresponding properties in [RevisionSettings](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings):

- [`insertRevisionColor`](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings#insertrevisioncolor): Sets the color for inserted content.
- [`deleteRevisionColor`](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings#deleterevisioncolor): Sets the color for deleted content.
- [`insertedRowColor`](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings#insertedrowcolor): Sets the background color for inserted table rows.
- [`deletedRowColor`](https://ej2.syncfusion.com/react/documentation/api/document-editor/revisionsettings#deletedrowcolor): Sets the background color for deleted table rows.
 
The following example shows how to customize revision type colors instead of using the default author-based colors.
 
```typescript
import {
  DocumentEditorContainerComponent,
  Toolbar
} from '@syncfusion/ej2-react-documenteditor';
import { useRef } from 'react';

function App() {
  const containerRef = useRef<DocumentEditorContainerComponent>(null);

  const onCreated = () => {
    const container = containerRef.current;

    if (container) {
      container.documentEditorSettings.revisionSettings = {
        insertRevisionColor: '#22C55E',
        deleteRevisionColor: '#EF4444',
        insertedRowColor: '#7C3AED',
        deletedRowColor: '#F97316'
      };
    }
  };

  return (
    <DocumentEditorContainerComponent
      id="container"
      ref={containerRef}
      enableToolbar={true}
      created={onCreated}
      serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
    />
  );
}

export default App;
```
N> 1. These settings only affect how revisions are displayed in the DOCX Editor and are not stored in the document.
N> 2. By default, all revision types use author-specific colors ('byAuthor').


## Filter Changes by User

The built-in review panel in the DOCX Editor supports filtering changes based on the user.

![Filter changes by user in review panel](./images/filter-changes-by-user.png)

## Online Demo

Explore how to track and review changes in Word documents using the React DOCX Editor in this live demo [here](https://document.syncfusion.com/demos/docx-editor/react/#/tailwind3/document-editor/track-changes).

## Video tutorial 

To learn more about Track Changes in the DOCX Editor component, refer to the video below.

{% youtube "https://www.youtube.com/watch?v=Ke27Mip4bN0" %}

## Frequently Asked Questions

### Why are custom track changes colors not preserved in the exported document?

Custom track changes colors are not stored in document formats. The Document Editor provides custom track changes colors as an editor-only feature. After export, track changes colors are determined by the application used to open the document.

## See Also

* [How to customize track changes color](https://support.syncfusion.com/kb/article/25232/)
* [How to restrict track changes for users](https://support.syncfusion.com/kb/article/21708/)
