---
layout: post
title: Slides in Vue PPTX Editor | Syncfusion
description: Learn how to add slides, choose a layout, and turn slide reordering on or off in the Vue PPTX Editor.
control: Slides
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Slides in Vue PPTX Editor

The Vue PPTX Editor allows users to add slides using nine predefined layouts, including title, content, comparison, and blank layouts. This section explains how to insert slides through the Insert tab, explore the available layouts, and add slides programmatically using the newSlide method.

N> Inject the `Editor` module to insert a new slide and reorder slides.

## Insert a New Slide

A new slide is inserted after the currently selected slide and automatically becomes the active slide, allowing users to start editing immediately.

You can add a slide using either of the following options:

* **New Slide** - Click **New Slide** in the **Slides** group on the **Home** or **Insert** tab to add a slide with the default **Title Slide** layout.
* **Choose a Layout** - Click the dropdown arrow next to **New Slide** and select a layout from the gallery to insert a slide with the selected layout.

![Insert Slide](../images/InsertSlide.png)

## Slide Layouts

The layout gallery lists nine layouts in the order PowerPoint shows them. Each layout has a preview icon and a name.

| Layout | Identifier | Description |
|---|---|---|
| Title Slide | `title` | An opening slide with a title and a subtitle. This is the default layout. |
| Title and Content | `obj` | A title with one content area for a bulleted list, text, or other content. |
| Section Header | `secHead` | A title and a text area that introduce a new section of the presentation. |
| Two Content | `twoObj` | A title with two content areas placed side by side. |
| Comparison | `twoTxTwoObj` | A title, two headings, and two content areas for comparing two items. |
| Title Only | `titleOnly` | A title with the rest of the slide free for shapes, tables, or images. |
| Blank | `blank` | An empty slide with no placeholders. |
| Content with Caption | `objTx` | A short caption beside a larger content area. |
| Picture with Caption | `picTx` | A picture area with a caption beside it. |

## Insert a Slide Using the newSlide Method

Use the `newSlide` method to add a slide after the currently selected slide. Specify a layout identifier from the table above to select a layout. If no argument is provided, the editor adds a slide using the default **Title Slide** layout.

The following example adds a slide with the default layout and a slide with the **Title and Content** layout.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div id="app">
        <div>
            <button @click="addDefaultSlide">New Slide</button>
            <button @click="addTitleAndContentSlide">Add Title and Content Slide</button>
        </div>
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    </div>
</template>

<script setup>
import { provide, ref } from "vue";
import { PptxEditorComponent as EjsPptxeditor, Toolbar, ThumbnailView, Editor } from "@syncfusion/ej2-vue-pptxeditor";

const pptxeditor = ref(null);

// Inject the Toolbar, ThumbnailView and Editor modules
provide("pptxeditor", [Toolbar, ThumbnailView, Editor]);

const addDefaultSlide = () => {
    pptxeditor.value.ej2Instances.newSlide();
};

const addTitleAndContentSlide = () => {
    pptxeditor.value.ej2Instances.newSlide("obj");
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div id="app">
        <div>
            <button v-on:click="addDefaultSlide">New Slide</button>
            <button v-on:click="addTitleAndContentSlide">Add Title and Content Slide</button>
        </div>
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, Toolbar, ThumbnailView, Editor } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Editor]
    },

    methods: {
        addDefaultSlide() {
            this.$refs.pptxeditor.ej2Instances.newSlide();
        },

        addTitleAndContentSlide() {
            this.$refs.pptxeditor.ej2Instances.newSlide('obj');
        }
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

N> Use a valid slide layout identifier from the **Slide Layouts** table with the `newSlide` method. For example, `newSlide('twoObj')` adds a **Two Content** slide. Invalid identifiers will not add a slide.

## Enable or Disable Slide Reordering

Slide reordering lets users drag slides to change their order in the presentation. Set the `enableSlideDragAndDrop` property to `true` to allow reordering, or to `false` to keep the slide order fixed. The default value enables reordering.

The following example adds buttons that turn slide reordering on and off.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div id="app">
        <div>
            <button @click="enableDragAndDrop">Enable Slide Reordering</button>
            <button @click="disableDragAndDrop">Disable Slide Reordering</button>
        </div>
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
            :enableSlideDragAndDrop="enableSlideDragAndDrop">
        </ejs-pptxeditor>
    </div>
</template>

<script setup>
import { provide, ref } from "vue";
import { PptxEditorComponent as EjsPptxeditor, Toolbar, ThumbnailView, Editor } from "@syncfusion/ej2-vue-pptxeditor";

const enableSlideDragAndDrop = ref(true);

// Inject the Toolbar, ThumbnailView and Editor modules
provide("pptxeditor", [Toolbar, ThumbnailView, Editor]);

const enableDragAndDrop = () => {
    enableSlideDragAndDrop.value = true;
};

const disableDragAndDrop = () => {
    enableSlideDragAndDrop.value = false;
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div id="app">
        <div>
            <button v-on:click="enableDragAndDrop">Enable Slide Reordering</button>
            <button v-on:click="disableDragAndDrop">Disable Slide Reordering</button>
        </div>
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
            :enableSlideDragAndDrop="enableSlideDragAndDrop">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, Toolbar, ThumbnailView, Editor } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    data() {
        return {
            enableSlideDragAndDrop: true
        };
    },

    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Editor]
    },

    methods: {
        enableDragAndDrop() {
            this.enableSlideDragAndDrop = true;
        },

        disableDragAndDrop() {
            this.enableSlideDragAndDrop = false;
        }
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}
