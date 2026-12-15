---
layout: post
title: Tables in Vue PPTX Editor | Syncfusion
description: Learn how to insert a table into a slide and work with its cells, rows, and columns in the Syncfusion Vue PPTX Editor control.
control: Tables
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Tables in Vue PPTX Editor

The Vue PPTX Editor allows users to insert and edit tables in presentation slides. Tables organize data into rows and columns, making it easier to compare values and present information clearly.

This section explains how to insert tables programmatically or through the editor ribbon, and how to add and edit text within table cells.

N> Inject the `Editor` module to insert a table and edit table contents.

## Insert Table

Insert a table from the **Insert** tab or from code. Use the `insertTable` method with the number of rows and columns. The editor places the table on the current slide.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div id="app">
        <div>
            <button @click="addTable">Insert Table</button>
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
import { PptxEditorComponent as EjsPptxeditor, Toolbar } from "@syncfusion/ej2-vue-pptxeditor";

const pptxeditor = ref(null);

// Inject the Toolbar module
provide("pptxeditor", [Toolbar]);

// Insert a table with 3 rows and 4 columns
const addTable = () => {
    pptxeditor.value.insertTable(3, 4);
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
            <button v-on:click="addTable">Insert Table</button>
        </div>
        <ejs-pptxeditor
            ref="pptxeditor"
            style="width: 100%;"
            documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    provide: {
        pptxeditor: [Toolbar]
    },

    methods: {
        addTable() {
            // Insert a table with 3 rows and 4 columns
            this.$refs.pptxeditor.insertTable(3, 4);
        }
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

## Insert Table Using the UI

1. Open the **Insert** tab on the ribbon.
2. In the **Text** group, click **Table** to open the table grid.
3. Hover over the grid to select the required number of rows and columns. The heading displays the selected table size, such as `6x4 Table`.
4. Select the desired cell to insert a table with the selected rows and columns into the current slide.

The grid offers up to 10 columns and 8 rows. To insert a larger table, use the `insertTable` method described above.

## Enter Text in a Table

1. Click a cell in the table to start editing.
2. Type the required text. The text automatically wraps within the cell's width.
3. Click another cell to continue editing.

Each cell contains its own text, allowing you to enter headings, labels, and values independently.
