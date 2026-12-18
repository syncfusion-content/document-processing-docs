---
layout: post
title: Track Changes in Blazor DOCX Editor | Syncfusion
description: Track changes in Blazor DOCX Editor records document modifications and enables reviewers to accept or reject revisions efficiently.
platform: document-processing
control: DOCX Editor
documentation: ug
---

# Track Changes in Blazor DOCX Editor

Track Changes allows you to keep a record of changes or edits made to a document. You can then choose to accept or reject the modifications. It is a useful tool for managing changes made by several reviewers to the same document. If the track changes option is enabled, all editing operations are preserved as revisions in [Blazor DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/blazor-docx-editor) (Document Editor).

Starting from v35.1.xx, the default value of table row insertion and deletion colors are changed based on author. To retain the previous static colors, add the following code.

```csharp
container.DocumentEditorSettings.RevisionSettings = new RevisionSettingsModel() {
        InsertRevisionColor = "byAuthor",
        DeleteRevisionColor = "byAuthor",
        InsertedRowColor = "#0078D4", 
        DeletedRowColor = "#E3008C" 
      };
```

## Enable track changes in DOCX Editor

The following example demonstrates how to enable track changes.

```csharp
<SfDocumentEditorContainer ID="cont" @ref="container" EnableTrackChanges="true" EnableToolbar="true">
</SfDocumentEditorContainer>
```
N> Track changes are document level settings. When opening a document, if the document does not have track changes enabled, then `EnableTrackChanges` is reset to `false` even if we set `EnableTrackChanges="true"` in the initial rendering. If you want to enable track changes for all the documents, we recommend enabling track changes inside the `DocumentChanged` event. The following example demonstrates how to enable Track Changes for all the documents while opening.

```csharp
<SfDocumentEditorContainer @ref="container" Height="590px" EnableToolbar=true>
    <DocumentEditorContainerEvents  DocumentChanged="OnDocumentChange" >
    </DocumentEditorContainerEvents>
</SfDocumentEditorContainer>
 
@code { 
    SfDocumentEditorContainer container; 
     public void OnDocumentChange()
    {
        if(container != null){
            container.EnableTrackChanges = true;
        }
    }
};
```

## Show or Hide revisions pane

The revisions pane lists the tracked changes in the document. Use the `ShowRevisions` property to show or hide it. It is a boolean property, and its default value is `false`.

`ShowRevisions` only shows or hides the pane. It does not turn tracking on; use `EnableTrackChanges` for that. When `ShowRevisions` is set to `false` while the comments pane is open and the document has comments, the comments pane is shown instead. The revisions pane is also hidden when the editor is read-only or the document is protected.

The following example shows the revisions pane when the editor is initialized.

```cshtml
<SfDocumentEditor EnableTrackChanges="true" ShowRevisions="true" Height="330px"></SfDocumentEditor>
```

The following example code toggles the revisions pane at runtime.

```csharp
@using Syncfusion.Blazor.DocumentEditor
<SfDocumentEditorContainer @ref="container" EnableToolbar=true EnableTrackChanges=true>
    <DocumentEditorContainerEvents Created="OnLoad"></DocumentEditorContainerEvents>
</SfDocumentEditorContainer>

@code {
    SfDocumentEditorContainer container;
    public async void OnLoad(object args)
    {
        container.DocumentEditor.ShowRevisions=true; // To show revisions pane
        container.DocumentEditor.ShowRevisions=false; // To hide revisions pane
    }
}
```


## Navigate between tracked changes

The following example demonstrates how to navigate tracked revisions programmatically.

```csharp
/**
 * Navigate to next tracked change from the current selection.
 */
await container.DocumentEditor.Selection.NavigateNextRevisionAsync();

/**
 * Navigate to previous tracked change from the current selection.
 */
await container.DocumentEditor.Selection.NavigatePreviousRevisionAsync();
```
## Custom Colors for Track Changes

You can set an array of colors to show track changes such as insertions and deletions in the DOCX editor by configuring the [`revisionColors`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.RevisionSettingsModel.html#Syncfusion_Blazor_DocumentEditor_RevisionSettingsModel_RevisionColors) property in [RevisionSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.RevisionSettingsModel.html). Each author is assigned a color in order: the first author gets the first color, the second author gets the next, and so on. If there are more authors than colors, the assignment starts again from the beginning of the array.

The following example illustrates how to set the color order for track changes in the DOCX Editor

```csharp
@using Syncfusion.Blazor.DocumentEditor

<SfDocumentEditorContainer @ref="container" EnableToolbar="true" DocumentEditorSettings="settings">
</SfDocumentEditorContainer>

@code {
    private SfDocumentEditorContainer container;
    // Define settings with revision colors
    private DocumentEditorSettingsModel Settings = new DocumentEditorSettingsModel()
    {
        RevisionSettings = new RevisionSettingsModel() 
        { 
            RevisionColors = new string[]
            {
                "#0000ff",
                "#bb00ff",
                "#c14f16"
            }
        }
    };
}
```

## Set colors for revision types

By default, the DOCX Editor uses author-based colors for tracked changes. You can also customize colors for specific revision types, such as inserted content, deleted content, inserted table rows, and deleted table rows by configuring the corresponding properties in [RevisionSettings](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.RevisionSettingsModel.html):

- [`insertRevisionColor`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.RevisionSettingsModel.html#Syncfusion_Blazor_DocumentEditor_RevisionSettingsModel_InsertRevisionColor): Sets the color for inserted content.
- [`deleteRevisionColor`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.RevisionSettingsModel.html#Syncfusion_Blazor_DocumentEditor_RevisionSettingsModel_DeleteRevisionColor): Sets the color for deleted content.
- [`insertedRowColor`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.RevisionSettingsModel.html#Syncfusion_Blazor_DocumentEditor_RevisionSettingsModel_InsertedRowColor): Sets the background color for inserted table rows.
- [`deletedRowColor`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.RevisionSettingsModel.html#Syncfusion_Blazor_DocumentEditor_RevisionSettingsModel_DeletedRowColor): Sets the background color for deleted table rows.

 
The following example shows how to customize revision type colors instead of using the default author-based colors.
 
```csharp

<SfDocumentEditorContainer EnableToolbar=true Height="890px" EnableTrackChanges="true" DocumentEditorSettings="@Settings"></SfDocumentEditorContainer>

@code{
    private DocumentEditorSettingsModel Settings = new DocumentEditorSettingsModel
    {
        RevisionSettings = new RevisionSettingsModel()
        {
            InsertRevisionColor = "#22C55E",
            DeleteRevisionColor = "#EF4444",
            InsertedRowColor = "#f6fa06",
            DeletedRowColor = "#3a02bb"
        }
    };
}
```
N> 1. These settings only affect how revisions are displayed in the DOCX Editor and are not stored in the document.
N> 2. By default, all revision types use author-specific colors ('byAuthor').

## Filter changes by user

In the DOCX Editor, we have a built-in review panel in which we have provided support for filtering changes based on the user.

![Track changes in Blazor DOCX Editor](images/track-changes.png)

## Add custom metadata with the author

The DOCX Editor provides options to customize revisions using [`RevisionSettings`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.DocumentEditorSettingsModel.html#Syncfusion_Blazor_DocumentEditor_DocumentEditorSettingsModel_RevisionSettings). The `CustomData` property allows you to attach additional metadata to tracked revisions in the Word Processor. This metadata can represent roles, tags, or any custom identifier for the revision. To display this metadata along with the author name in the Track Changes pane, you must enable the `ShowCustomDataWithAuthor` property.

The following example code illustrates how to enable and update custom metadata for track changes revisions.

```csharp
@using Syncfusion.Blazor.DocumentEditor

<SfDocumentEditorContainer @ref="container" Height="590px" DocumentEditorSettings="@settings" EnableTrackChanges="true"></SfDocumentEditorContainer> 

@code {
    SfDocumentEditorContainer container; 
    DocumentEditorSettingsModel settings = new DocumentEditorSettingsModel() 
    { RevisionSettings= { CustomData = "Developer", ShowCustomDataWithAuthor = true }};
}
```

The Track Changes pane will display the author name along with the custom metadata, as shown in the screenshot below.

![Custom metadata along with author](images/track-changes-customData.png)

N> When you export the document as SFDT, the customData value is stored in the revision collection. When you reopen the SFDT, the custom data is automatically restored and displayed in the Track Changes pane.

N> Other than SFDT export (e.g., DOCX and others), the customData is not preserved, as it is specific to the DOCX Editor component.

## Protect the document in track changes only mode

DOCX Editor provides support for protecting the document with `RevisionsOnly` protection. In this protection, users can view the document and make their corrections, but they cannot accept or reject any tracked changes in the document. Later, the author can view their corrections and accept or reject the changes.

DOCX Editor provides an option to protect and unprotect the document using [`EnforceProtectionAsync`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.EditorModule.html#Syncfusion_Blazor_DocumentEditor_EditorModule_EnforceProtectionAsync_System_String_Syncfusion_Blazor_DocumentEditor_ProtectionType_) and [`StopProtectionAsync`](https://help.syncfusion.com/cr/blazor/Syncfusion.Blazor.DocumentEditor.EditorModule.html#Syncfusion_Blazor_DocumentEditor_EditorModule_StopProtectionAsync_System_String_) APIs.

The following example code illustrates how to enforce and stop protection in the Document Editor container.

```csharp
@using Syncfusion.Blazor.DocumentEditor

<button @onclick="protectDocument">Protection</button>
<SfDocumentEditorContainer @ref="container" EnableToolbar=true></SfDocumentEditorContainer>

@code {
    SfDocumentEditorContainer container;
    protected async void protectDocument(object args)
    {
        //enforce protection
        await container.DocumentEditor.Editor.EnforceProtectionAsync("123", ProtectionType.RevisionsOnly);
        //stop the document protection
        await container.DocumentEditor.Editor.StopProtectionAsync("123");
    }
}
```

Tracked changes only protection can be enabled in UI by using [Restrict Editing pane](./restrict-editing)

![Enable track changes only protection](images/tracked-changes.png)

N> In enforce Protection method, first parameter denotes password and second parameter denotes protection type. Possible values of protection type are `NoProtection |ReadOnly |FormFieldsOnly |CommentsOnly |RevisionsOnly`. In stop protection method, parameter denotes the password.

## Online demo

Explore how to track and review changes in Word documents using the Blazor DOCX Editor in this live [Blazor Track Changes demo](https://document.syncfusion.com/demos/docx-editor/blazor-server/document-editor/track-changes?theme=fluent2).

## Frequently Asked Questions

### Why are custom track changes colors not preserved in the exported document?

Custom track changes colors are not stored in document formats. The Document Editor provides custom track changes colors as an editor-only feature. After export, track changes colors are determined by the application used to open the document.

## See Also

*   [How to customize track changes color in Blazor DOCX Editor?](https://support.syncfusion.com/kb/article/25229/)