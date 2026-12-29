---
layout: post
title: Track Changes in ASP.NET MVC DOCX Editor | Syncfusion
description: Track changes in ASP.NET MVC DOCX Editor records document modifications and enables reviewers to accept or reject revisions efficiently.
platform: document-processing
control: Track Changes
documentation: ug
---

# Track Changes in ASP.NET MVC DOCX Editor

Track Changes allows you to keep a record of changes or edits made to a document. You can then choose to accept or reject the modifications. It is a useful tool for managing changes made by several reviewers to the same document. If the Track Changes option is enabled, all editing operations are preserved as revisions in the DOCX Editor.

Starting from v35.1.xx, the default value of table row insertion and deletion colors are changed based on author. To retain the previous static colors, add the following code.

```typescript
container.documentEditorSettings.revisionSettings = {
        insertRevisionColor: 'byAuthor',
        deleteRevisionColor: 'byAuthor',
        insertedRowColor: '#0078D4', 
        deletedRowColor: '#E3008C' 
      };
```

## Enable track changes in DOCX Editor

The following example demonstrates how to enable Track Changes.


{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Track-changes-only.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

N> Track changes are document-level settings. When opening a document, if the document does not have track changes enabled, then `enableTrackChanges` will be disabled even if `enableTrackChanges = true` is set during the initial rendering. If you want to enable track changes for all documents, then enable track changes during the `documentChange` event. The following example demonstrates how to enable Track Changes for all documents while opening.


{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-default/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Track-changes-default.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-default/document-editor.cs %}
{% endhighlight %}
{% endtabs %}
## Show/Hide revisions pane

The revisions pane lists the tracked changes in the document. Use the `ShowRevisions` property to show or hide it. It is a boolean property, and its default value is `false`.

`ShowRevisions` only shows or hides the pane. It does not turn tracking on; use `EnableTrackChanges` for that. When `ShowRevisions` is set to `false` while the comments pane is open and the document has comments, the comments pane is shown instead. The revisions pane is also hidden when the editor is read-only or the document is protected.

The following example enables track changes in the Document Editor Container.

```cshtml
@(Html.EJS().DocumentEditorContainer("container").EnableTrackChanges(true).EnableToolbar(true).Height("590px").Render())
```

The following example shows or hides the revisions pane.

```javascript
var container = document.getElementById('container').ej2_instances[0];
container.documentEditor.showRevisions = true;
container.documentEditor.showRevisions = false;
```

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/toggle-track-pane/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Track-changes-only.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/toggle-track-pane/document-editor.cs %}
{% endhighlight %}
{% endtabs %}
## Get all tracked revisions

The following example demonstrates how to get all tracked revisions from the current document.

```typescript
/**
 * Get revisions from the current document
 */
var revisions  = container.documentEditor.revisions;
```

## Accept or reject all changes programmatically

The following example demonstrates how to accept or reject all changes.

```typescript
/**
 * Get revisions from the current document
 */
var revisions = container.documentEditor.revisions;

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

```typescript
/**
 * Get revisions from the current document
 */
var revisions  = container.documentEditor.revisions;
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

```typescript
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

You can set an array of colors to show track changes such as insertions and deletions in the DOCX editor. Each author is assigned a color in order: the first author gets the first color, the second author gets the next, and so on. If there are more authors than colors, the assignment starts again from the beginning of the array.

The following example illustrates how to set the color order for track changes in the DOCX Editor

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-revision-colors/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Track-changes-revision-colors.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-revision-colors/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

## Set colors for revision types

By default, the DOCX Editor uses author-based colors for tracked changes. You can also customize colors for specific revision types, such as inserted content, deleted content, inserted table rows, and deleted table rows.
 
The following example shows how to customize revision type colors instead of using the default author-based colors.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-RevisionTypeColors/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Track-changes-RevisionTypeColors.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-RevisionTypeColors/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

N> 1. These settings only affect how revisions are displayed in the DOCX Editor and are not stored in the document.
N> 2. By default, all revision types use author-specific colors ('byAuthor').

## Filtering changes based on user

The DOCX Editor has a built-in review panel that supports filtering changes by user.

![Track changes](images/track-changes.png)

## Custom metadata along with author

The DOCX Editor provides a `revisionSettings` property to customize revisions. The `customData` property allows you to attach additional metadata to tracked revisions in the Word Processor. This metadata can represent roles, tags, or any custom identifier for the revision. To display this metadata along with the author name in the Track Changes pane, you must enable the `showCustomDataWithAuthor` property.

The following example code illustrates how to enable and update custom metadata for track changes revisions.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-revisionSettings/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Track-changes.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-revisionSettings/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

The Track Changes pane will display the author name along with the custom metadata, as shown in the screenshot below.

![Custom metadata along with author](images/track-changes-customData.png)

N> When you export the document as SFDT, the `customData` value is stored in the revision collection. When you reopen the SFDT, the custom data is restored automatically and displayed in the Track Changes pane. Other than SFDT export (e.g., DOCX and others), the `customData` is not preserved, as it is specific to the DOCX Editor component.

## Protect the document in track changes only mode

The DOCX Editor provides support for protecting the document with `RevisionsOnly` protection. In this protection, all users can view the document and make corrections, but they cannot accept or reject any tracked changes in the document. Later, the author can view their corrections and accept or reject the changes.

The DOCX Editor provides options to protect and unprotect a document using the `enforceProtection` and `stopProtection` APIs.

The following example code illustrates how to enforce and stop protection in the Document Editor container.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-only-protect/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Track-changes-only.cs" %}
{% include code-snippet/document-editor/asp-net-mvc/document-editor-container/track-changes-only-protect/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

Tracked changes only protection can be enabled in UI by using [Restrict Editing pane](./document-management#restrict-editing-pane)

![Enable track changes only protection](images/tracked-changes.png)

N> In the `enforceProtection` method, the first parameter denotes the password and the second parameter denotes the protection type. Possible values of the protection type are `NoProtection | ReadOnly | FormFieldsOnly | CommentsOnly | RevisionsOnly`. In the `stopProtection` method, the parameter denotes the password.

## Online demo

Explore how to track and review changes in Word documents using the ASP.NET MVC DOCX Editor in this [live demo](https://document.syncfusion.com/demos/docx-editor/asp-net-mvc/documenteditor/trackchanges#/tailwind3).

## Frequently Asked Questions

### Why are custom track changes colors not preserved in the exported document?

Custom track changes colors are not stored in document formats. The Document Editor provides custom track changes colors as an editor-only feature. After export, track changes colors are determined by the application used to open the document.
