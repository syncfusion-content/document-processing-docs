---
layout: post
title: Restrict Editing in Vue PPTX Editor | Syncfusion
description: Learn how to open a presentation in read-only mode in the Vue PPTX Editor so that viewers can review slides without changing their content.
platform: document-processing
control: Restrict Editing
documentation: ug
domainurl: ##DomainURL##
---

# Restrict Editing in Vue PPTX Editor

The Restrict Editing feature lets you control how users can change a presentation in the Vue PPTX Editor. You can open a presentation as read-only so that viewers can review slides without changing their content.

## Read-only mode

Read-only mode prevents users from modifying presentation content. Users can view slides, including text, shapes, tables, and images, without making changes.

You can enable read-only mode in two ways:

1. **Without injecting the Editor module:** Do not inject the `Editor` module to open the presentation in read-only mode.
2. **Using the enableEditor property:** Inject the `Editor` module and set the `enableEditor` property to `false` to disable editing.

### Read-only mode without injecting the Editor module

You can open a presentation in read-only mode by excluding the `Editor` module from the injected services.

The following code example demonstrates how to open a presentation in read-only mode without injecting the `Editor` module.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
    <div id="app">
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    </div>
</template>

<script setup>
import { provide } from "vue";
import { PptxEditorComponent as EjsPptxeditor, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow } from "@syncfusion/ej2-vue-pptxeditor";

// Inject every module except Editor
provide("pptxeditor", [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]);
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
    <div id="app">
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

### Read-only mode using the enableEditor property

You can also enable read-only mode by injecting the `Editor` module and setting the `enableEditor` property to `false`. This allows users to view the presentation without modifying its content.

The following code example demonstrates how to enable read-only mode using the `enableEditor` property.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
    <div id="app">
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
            :enableEditor="false">
        </ejs-pptxeditor>
    </div>
</template>

<script setup>
import { provide } from "vue";
import { PptxEditorComponent as EjsPptxeditor, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor } from "@syncfusion/ej2-vue-pptxeditor";

// Inject every module, including Editor
provide("pptxeditor", [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]);
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
    <div id="app">
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx"
            :enableEditor="false">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, Editor]
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}
