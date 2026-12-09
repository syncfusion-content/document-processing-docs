---
layout: post
title: Override Keyboard Shortcuts in Vue PPTX Editor | Syncfusion
description: Override default keyboard shortcuts in Syncfusion Vue PPTX Editor to customize user interactions and implement application-specific commands.
platform: document-processing
control: Override Keyboard Shortcuts
documentation: ug
---

# How to Override Keyboard Shortcuts in Vue PPTX Editor

[Vue PPTX Editor](https://www.syncfusion.com/pptx-editor-sdk/vue-pptx-editor) triggers the `keyDown` event every time a key is pressed and provides an instance of `PptxEditorKeyDownEventArgs`. You can use the `isHandled` property to override the keyboard shortcut behavior.

## Prevent the default keyboard shortcut

The following code shows how to prevent the `Ctrl + C` keyboard shortcut for copying selected content in the PPTX Editor.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
    <div>
        <ejs-pptxeditor ref="pptxEditor" style="width: 100%; display: block;"
            documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx"
            v-bind:keyDown='onKeyDown'></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { provide, ref } from "vue";
import { PptxEditorComponent as EjsPptxeditor, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

const pptxEditor = ref(null);

provide('pptxeditor', [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]);

const onKeyDown = function (args) {
    let keyCode = args.event.which || args.event.keyCode;
    let isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);

    // 67 is the character code for 'C'
    if (isCtrlKey && keyCode === 67) {
        // Prevent built-in editor copy action
        args.isHandled = true;
        args.event.preventDefault();
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-vue-pptxeditor/styles/tailwind3.css";
</style>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
    <div>
        <ejs-pptxeditor ref="pptxEditor" style="width: 100%; display: block;"
            documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx"
            v-bind:keyDown='onKeyDown'></ejs-pptxeditor>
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
    },
    methods: {
        onKeyDown: function (args) {
            let keyCode = args.event.which || args.event.keyCode;
            let isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);

            // 67 is the character code for 'C'
            if (isCtrlKey && keyCode === 67) {
                // Prevent built-in editor copy action
                args.isHandled = true;
                args.event.preventDefault();
            }
        }
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-vue-pptxeditor/styles/tailwind3.css";
</style>
{% endhighlight %}
{% endtabs %}

## Override or define the keyboard shortcut

You can override or define a new keyboard shortcut behavior instead of preventing the keyboard shortcut.

For example, the `F5` keyboard shortcut starts the slide show from the beginning by default, and there is no behavior for `Ctrl + Enter`. The following code demonstrates how to override the `F5` shortcut to start the slide show from the current slide and define `Ctrl + Enter` to start the slide show from the beginning.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
    <div>
        <ejs-pptxeditor ref="pptxEditor" style="width: 100%; display: block;"
            documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx"
            :enableSlideShow='true' v-bind:keyDown='onKeyDown'></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { provide, ref } from "vue";
import { PptxEditorComponent as EjsPptxeditor, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

const pptxEditor = ref(null);

provide('pptxeditor', [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]);

const onKeyDown = function (args) {
    let keyCode = args.event.which || args.event.keyCode;
    let isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
    let isEnterKey = keyCode === 13;

    // 116 is the character code for 'F5'
    if (!isCtrlKey && keyCode === 116) {
        // Override default F5 action and start the slide show from the current slide
        args.isHandled = true;
        args.event.preventDefault();
        pptxEditor.value.startSlideShowFromCurrent();
    } else if (isCtrlKey && isEnterKey) {
        // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
        args.isHandled = true;
        pptxEditor.value.startSlideShowFromBeginning();
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-vue-pptxeditor/styles/tailwind3.css";
</style>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
    <div>
        <ejs-pptxeditor ref="pptxEditor" style="width: 100%; display: block;"
            documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx"
            :enableSlideShow='true' v-bind:keyDown='onKeyDown'></ejs-pptxeditor>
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
    },
    methods: {
        onKeyDown: function (args) {
            let keyCode = args.event.which || args.event.keyCode;
            let isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
            let isEnterKey = keyCode === 13;

            // 116 is the character code for 'F5'
            if (!isCtrlKey && keyCode === 116) {
                // Override default F5 action and start the slide show from the current slide
                args.isHandled = true;
                args.event.preventDefault();
                this.$refs.pptxEditor.startSlideShowFromCurrent();
            } else if (isCtrlKey && isEnterKey) {
                // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
                args.isHandled = true;
                this.$refs.pptxEditor.startSlideShowFromBeginning();
            }
        }
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-vue-pptxeditor/styles/tailwind3.css";
</style>
{% endhighlight %}
{% endtabs %}
