---
layout: post
title: Document Management in Vue DOCX Editor | Syncfusion
description: Document management in Vue DOCX Editor provides editing restrictions and user permissions to secure document content.
control: Document management 
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Document Management in Vue DOCX Editor

[Vue DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/vue-docx-editor) (Document Editor) provides support to restrict editing. When the protected document includes range permission, then unique user or user group only authorized to edit separate text area.

## Set current user

You can use the `currentUser` property to authorize the current document user by name, email, or user group name.

The following code shows how to set currentUser.

```javascript
this.$refs.doceditcontainer.ej2Instances.documentEditor.currentUser = 'engineer@mycompany.com';
```

## Highlighting the text area

You can highlight the editable region of the current user using the `userColor` property.

The following code shows how to set userColor.

```javascript
this.$refs.doceditcontainer.ej2Instances.documentEditor.userColor = '#fff000';
```

You can toggle the highlight the editable region value using the "highlightEditableRanges" property.

The following code shows how to toggle the highlight editable region value.

```javascript
this.$refs.doceditcontainer.ej2Instances.documentEditor.documentEditorSettings.highlightEditableRanges = true; 
```

## Restrict Editing Pane

Restrict Editing Pane provides the following options to manage the document:
* To apply formatting restrictions to the current document, select the allow formatting checkbox.
* To apply editing restrictions to the current document, select the read only checkbox.
* To add users to the current document, select the more users option and add user from the popup dialog.
* To include range permission to the current document, select the parts of the document and choose users who are allowed to freely edit them from the listed checkbox.
* To apply the chosen editing restrictions, click the **YES, START ENFORCING PROTECTION** button. A dialog box displays asking for a password to protect.
* To stop protection, select **STOP PROTECTION** button. A dialog box displays asking for a password to stop protection.

To show or hide the Restrict Editing Pane from code, use the [showRestrictEditingPane](https://ej2.syncfusion.com/vue/documentation/api/document-editor/index-default#showrestricteditingpane) method. The method returns `void` and takes one optional parameter:

* `show` (`boolean`, optional): Set to `true` to show the pane or `false` to hide it. When `show` is omitted, the pane is shown.

The following code shows how to show and hide the pane with two buttons.

{% tabs %}
{% highlight html tabtitle="App.vue" %}

<template>
  <div>
    <button @click="showPane">Show Restrict Editing Pane</button>
    <button @click="hidePane">Hide Restrict Editing Pane</button>
    <ejs-documenteditorcontainer ref="container" height="600px" :enableToolbar="true"></ejs-documenteditorcontainer>
  </div>
</template>

<script>
export default {
  methods: {
    showPane() {
      this.$refs.container.ej2Instances.documentEditor.showRestrictEditingPane(true);
    },
    hidePane() {
      this.$refs.container.ej2Instances.documentEditor.showRestrictEditingPane(false);
    }
  }
}
</script>

{% endhighlight %}
{% endtabs %}

The following code shows the base editor setup required to render the Restrict Editing Pane. To unprotect the document, use password '123'.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/document-editor/vue/getting-started-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/document-editor/vue/getting-started-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "/document-processing/code-snippet/document-editor/vue/getting-started-cs1" %}

> The Web API hosted link `https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/` utilized in the DOCX Editor's serviceUrl property is intended solely for demonstration and evaluation purposes. For production deployment, please host your own web service with your required server configurations. You can refer and reuse the [GitHub Web Service example](https://github.com/SyncfusionExamples/EJ2-DocumentEditor-WebServices) or [Docker image](https://hub.docker.com/r/syncfusion/word-processor-server) for hosting your own web service and use for the serviceUrl property.

## See Also

* [How to protect the document in form filling mode](./form-fields#protect-the-document-in-form-filling-mode)
* [How to protect the document in comments only mode](./comments#protect-the-document-in-comments-only-mode)
* [How to protect the document in track changes only mode](./track-changes#protect-the-document-in-track-changes-only-mode)