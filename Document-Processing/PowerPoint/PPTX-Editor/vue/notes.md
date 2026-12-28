---
layout: post
title: Notes in Vue PPTX Editor | Syncfusion
description: Learn how to show, hide, and read speaker notes in the Vue PPTX Editor using built-in APIs for note pane management.
platform: document-processing
control: Notes
documentation: ug
---

# Notes in Vue PPTX Editor

The Notes pane displays the notes associated with the currently selected slide. It is built into the PPTX Editor and is available by default without requiring additional configuration.

Users can view slide-specific notes while navigating through the presentation, and the content automatically updates when a different slide is selected. The Notes pane can be opened from either the View tab or the Notes button in the status bar.

If the selected slide does not contain notes, the pane displays a message indicating that no notes are available for that slide.

![Notes](../images/Notes.png)

## Show or Hide Notes Pane

The PPTX Editor provides the `showNotes` and `hideNotes` methods to control the visibility of the Notes pane programmatically.

* `showNotes()` displays the Notes pane and shows the notes associated with the currently selected slide.
* `hideNotes()` hides the Notes pane from the editor interface.

These methods allow you to control the Notes pane based on your application's workflow without requiring user interaction.

The following example demonstrates how to show and hide the Notes pane:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
  <div class="control-section">
    <button id="showNotes" @click="showNotes">Show Notes</button>
    <button id="hideNotes" @click="hideNotes">Hide Notes</button>
    <ejs-pptxeditor ref="editor" id="container" documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
    </ejs-pptxeditor>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue';
import {
  PptxEditorComponent as EjsPptxeditor,
  Toolbar,
  ThumbnailView,
  Magnification,
  Navigation,
  Print,
  SlideShow
} from '@syncfusion/ej2-vue-pptxeditor';

const editor = ref(null);

provide('pptxeditor', [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]);

const showNotes = () => {
  editor.value.ej2Instances.showNotes();
};

const hideNotes = () => {
  editor.value.ej2Instances.hideNotes();
};
</script>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
  <div class="control-section">
    <button id="showNotes" @click="showNotes">Show Notes</button>
    <button id="hideNotes" @click="hideNotes">Hide Notes</button>
    <ejs-pptxeditor ref="editor" id="container" documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
    </ejs-pptxeditor>
  </div>
</template>

<script>
import {
  PptxEditorComponent,
  Toolbar,
  ThumbnailView,
  Magnification,
  Navigation,
  Print,
  SlideShow
} from '@syncfusion/ej2-vue-pptxeditor';

export default {
  name: 'App',
  components: {
    'ejs-pptxeditor': PptxEditorComponent
  },
  provide: {
    pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]
  },
  methods: {
    showNotes() {
      this.$refs.editor.ej2Instances.showNotes();
    },
    hideNotes() {
      this.$refs.editor.ej2Instances.hideNotes();
    }
  }
};
</script>

{% endhighlight %}
{% endtabs %}