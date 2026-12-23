---
layout: post
title: Shapes in Syncfusion Vue PPTX Editor Control | Syncfusion
description: Learn how to insert shapes and text boxes, move and resize them, and see supported shape types in the Syncfusion Vue PPTX Editor.
control: Shapes
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Shapes in Vue PPTX Editor

The Vue PPTX Editor allows users to add and edit shapes within presentation slides. Shapes can be used to highlight information, create diagrams, organize content, and improve slide design. The editor currently supports inserting text boxes, repositioning shapes on a slide, and resizing them to fit presentation requirements. This page explains how to insert a text box and manage its position and size using the editor interface.

N> Inject the `Editor` module to insert a text box or shape and to position and resize it.

## Supported Shapes

The PPTX Editor supports Lines, Rectangles, Basic Shapes, Block Arrows, Equation Shapes, Flowchart Shapes, and Stars and Banners. Users can insert these shapes, reposition them on slides, resize them, and customize their content and appearance within the editor.

![Supported Shapes](../images/SupportedShapes.png)

## Insert Shape

Insert a shape from the **Insert** tab or from code. Use the `insertShape` method with a preset id, such as `rect` for a rectangle. The editor then waits for the next press on the slide: a drag draws the shape at that size, and a click places a shape with a default size.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
  <div id="app">
    <button @click="insertShape">Insert Rectangle</button>
    <PptxEditorComponent
      ref="pptxEditor"
      id="pptxEditor"
      :enableEditor="true">
    </PptxEditorComponent>
  </div>
</template>

<script setup>
import { ref, provide } from 'vue';
import { PptxEditorComponent, Editor } from '@syncfusion/ej2-vue-pptxeditor';

const pptxEditor = ref(null);

provide('pptxeditor', [Editor]);

const insertShape = () => {
  pptxEditor.value.ej2Instances.insertShape('rect');
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <div id="app">
    <button @click="insertShape">Insert Rectangle</button>
    <ejs-pptxeditor ref="pptxEditor" id="pptxEditor" :enableEditor="true">
    </ejs-pptxeditor>
  </div>
</template>

<script>
import { PptxEditorComponent, Editor } from '@syncfusion/ej2-vue-pptxeditor';

export default {
  name: 'App',
  components: {
    'ejs-pptxeditor': PptxEditorComponent
  },
  provide: {
    pptxeditor: [Editor]
  },
  methods: {
    insertShape() {
      this.$refs.pptxEditor.ej2Instances.insertShape('rect');
    }
  }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% endtabs %}

## Insert Text Box

A text box holds text on a slide. The editor places it on the current slide and puts the caret inside it, so the user can type straight away.

Text boxes are added from the **Insert** tab. You can also start text box placement from code with the `insertTextBox` method, as shown below.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
  <div id="app">
    <button @click="addTextBox">Insert Text Box</button>
    <PptxEditorComponent ref="editor"></PptxEditorComponent>
  </div>
</template>

<script setup>
import { provide, ref } from 'vue';
import { PptxEditorComponent, Editor } from '@syncfusion/ej2-vue-pptxeditor';

const editor = ref(null);

provide('PptxEditor', [Editor]);

const addTextBox = () => {
  editor.value?.ej2Instances.insertTextBox();
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <div id="app">
    <button @click="addTextBox">Insert Text Box</button>
    <ejs-pptxeditor ref="editor" id="pptxEditor" :enableEditor="true"></ejs-pptxeditor>
  </div>
</template>

<script>
import { PptxEditorComponent, Editor } from '@syncfusion/ej2-vue-pptxeditor';

export default {
  name: 'App',
  components: {
    'ejs-pptxeditor': PptxEditorComponent
  },
  provide: {
    pptxeditor: [Editor]
  },
  methods: {
    addTextBox() {
      this.$refs.editor.ej2Instances.insertTextBox();
    }
  }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% endtabs %}

### Insert Text Box Using the UI

1. Open the **Insert** tab on the ribbon.
2. In the **Text** group, select **Text Box**. The editor arms placement for the next press on the slide.
3. On the slide, do one of the following:
  * Press and drag to draw a text box of the size you need.
  * ClickOnce to place a text box with a default size.
4. Type the text. The caret is already inside the new text box.
5. Select outside the text box to finish editing.

To cancel placement before you place the box, press **Esc**.

N> The **Shapes** gallery on the **Insert** tab also lists **Text Box**. Selecting it from the gallery starts the same placement.

## Positioning the Shape

Each shape has a position on the slide. The editor measures the position from the top-left corner of the slide. To change the position, move the shape with the pointer.

1. Select the shape. The editor shows the selection outline and resize handles.
2. Press the pointer on the shape and drag it to a new place on the slide.
3. Release the pointer. The shape stays at the new position.

A move is one undo step. Undoing the move returns the shape to its previous position.

## Resizing the Shape

Resizing changes the width and height of a selected shape. The editor shows resize handles around the selected shape, with the number and position of handles depends upon on the shape type.

1. Select the shape.
2. Press the pointer on a resize handle and drag it. Drag a corner handle to change the width and height together, or a side handle to change one dimension.
3. Release the pointer. The shape keeps its new size.
