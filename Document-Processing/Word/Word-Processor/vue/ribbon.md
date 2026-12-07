---
layout: post
title: Ribbon in Vue DOCX Editor | Syncfusion
description: Ribbon in Vue DOCX Editor provides a tabbed command interface to access editing tools and manage document content efficiently.
platform: document-processing
control: Ribbon
documentation: ug
domainurl: ##DomainURL##
---

# Ribbon in Vue DOCX Editor

The [Vue DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/vue-docx-editor) (Document Editor) provides a modern Ribbon interface similar to Microsoft Word's interface. This Ribbon UI provides an efficient and intuitive way to access editing features, organizing commands within well-structured tabs and groups to enhance your document editing experience. Additionally, the Ribbon interface supports contextual tabs. Contextual tabs appear only when certain elements, such as tables, images, or headers/footers, are selected in the document.

You can switch between the classic **Toolbar** and the new **Ribbon** UI, and you can also choose between **Classic** and **Simplified** ribbon layouts.

## Enable ribbon mode

To enable Ribbon in Vue DOCX Editor, use the [`toolbarMode`](https://ej2.syncfusion.com/vue/documentation/api/document-editor-container#toolbarmode) property of `DocumentEditorContainer`. The available toolbar modes are:

- **'Toolbar'** - The traditional toolbar UI.
- **'Ribbon'** - The Ribbon UI, which provides a tabbed interface with grouped commands.

By default, `toolbarMode` is `Toolbar`.

To use Ribbon mode, add DOCX Editor component and its dependent component styles available in **../node_modules/@syncfusion** package folder. This can be added as reference in **src/App.css**.

```css
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/document-editor/index.css";
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/document-editor-container/index.css";
```

The following code shows how to enable the `Ribbon` in the DOCX Editor.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-documenteditorcontainer ref="doceditcontainer" :toolbarMode="'Ribbon'"
        :serviceUrl="hostUrl" :enableToolbar='true' height='600px'></ejs-documenteditorcontainer>
    </div>
</template>
<script setup>
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from "@syncfusion/ej2-vue-documenteditor";
import { onMounted, ref } from 'vue';

const documenteditorcontainer = ref(null);
provide('DocumentEditorContainer', [Toolbar, Ribbon]);
onMounted(function () {
   var obj = this.$refs.doceditcontainer.ej2Instances.documentEditor;  
})
</script>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-documenteditorcontainer ref="doceditcontainer" :toolbarMode="'Ribbon'"
        :serviceUrl="hostUrl" :enableToolbar='true' height='600px'></ejs-documenteditorcontainer>
    </div>
</template>

<script>
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from "@syncfusion/ej2-vue-documenteditor";
export default {
    components: {
        'ejs-documenteditorcontainer':DocumentEditorContainerComponent,
    },
    provide: {
        DocumentEditorContainer: [Toolbar, Ribbon]
    },
    mounted() {
        var obj = this.$refs.doceditcontainer.ej2Instances.documentEditor;  
    }
};
</script>

{% endhighlight %}
{% endtabs %}

## Ribbon layouts

DOCX Editor provides two different Ribbon layouts:

- **Classic**: A traditional Office-like ribbon with detailed grouping and larger icons
- **Simplified**: A more compact ribbon design with streamlined controls

By default, `ribbonLayout` is set to `Simplified`. 

### Classic Ribbon

The Classic Ribbon displays commands in labeled groups, providing greater command visibility and quick access to document editing features.

![Classic Ribbon](images/classic-ribbon.png)

### Simplified Ribbon

The Simplified Ribbon reduces ribbon height and organizes items and groups into a single row, creating a more compact interface, providing more room for the document.

![Simplified Ribbon](images/simplified-ribbon.png)

### Ribbon layout comparison

| Classic Ribbon | Simplified Ribbon |
|----------------|-------------------|
| Grouped commands with section labels. | Compact single-row command layout. |
| Higher command visibility. | More document workspace. |
| Best for advanced editing. | Best for focused editing. |

### Choose a layout

| Scenario | Recommended Layout |
|-----------|-------------------|
| Advanced editing and formatting | Classic |
| Reading and reviewing documents | Simplified |
| Maximum command visibility | Classic |
| Maximum document workspace | Simplified |

The following code shows how to configure the ribbon layout in the DOCX Editor:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-documenteditorcontainer ref="doceditcontainer" :toolbarMode="'Ribbon'" :ribbonLayout="'Classic'"
        :serviceUrl="hostUrl" :enableToolbar='true' height='600px'></ejs-documenteditorcontainer>
    </div>
</template>
<script setup>
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from "@syncfusion/ej2-vue-documenteditor";
import { onMounted, ref } from 'vue';

const documenteditorcontainer = ref(null);
provide('DocumentEditorContainer', [Toolbar, Ribbon]);
onMounted(function () {
   var obj = this.$refs.doceditcontainer.ej2Instances.documentEditor;  
})
</script>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-documenteditorcontainer ref="doceditcontainer" :toolbarMode="'Ribbon'" :ribbonLayout="'Classic'"
        :serviceUrl="hostUrl" :enableToolbar='true' height='600px'></ejs-documenteditorcontainer>
    </div>
</template>

<script>
import { DocumentEditorContainerComponent, Toolbar, Ribbon } from "@syncfusion/ej2-vue-documenteditor";
export default {
    components: {
        'ejs-documenteditorcontainer':DocumentEditorContainerComponent,
    },
    provide: {
        DocumentEditorContainer: [Toolbar, Ribbon]
    },
    mounted() {
        var obj = this.$refs.doceditcontainer.ej2Instances.documentEditor;  
    }
};
</script>

{% endhighlight %}
{% endtabs %}

## See also

* [How to customize the ribbon](./how-to/customize-ribbon)
