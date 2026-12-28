---
layout: post
title: Magnification in Vue PPTX Editor | Syncfusion
description: Zoom a presentation in the Vue PPTX Editor from the status bar and ribbon, fit the slide to the window, and enable or disable zooming.
control: Magnification
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Magnification in Vue PPTX Editor

The Vue PPTX Editor provides magnification so you can enlarge or reduce the slide in the view area. You can zoom from the status bar, fit to window and zoom dropdown from View ribbon.

Zooming is available when the `Magnification` module is provided and [enableMagnification](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#enablemagnification) is `true`. By default, [enableMagnification](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#enablemagnification) is `true` and `zoom` is `100`. The supported range is **10%** to **400%**. Values outside that range are clamped, and an invalid value is ignored.

![Zooming](../images/Zooming.png)

## Public Methods

* [zoomIn](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomin) - Increases the current zoom level by 10 percentage points.
* [zoomOut](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomout) - Decreases the current zoom level by 10 percentage points.
* [setZoom](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#setzoom) - Sets the zoom level to the specified percentage.
* [zoomTo100](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomto100) - Sets the zoom level to 100%.
* [fitToWindow](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#fittowindow) - Fits the entire slide within the available view area.
* [fitWidth](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#fitwidth) - Fits the slide width within the available view area.

## Zooming via status bar

The status bar at the bottom of the editor includes a zoom cluster:

* **-** zoom out icon decreases the zoom by 10 percentage points.
* The slider snaps to 25%, 50%, 75%, 100%, 125%, 150%, 200%, 300%, and 400%.
* **+** zoom in icon increases the zoom by 10 percentage points.
* The percentage label shows the current zoom.
* The fit icon fits the whole slide in the view area.

These status bar options call the editor zoom APIs. You can use the same APIs from code.

To enable magnification, provide the `Magnification` module and add the dependent component styles from the **../node_modules/@syncfusion** package folder. Add the style references in **src/App.css**.

{% tabs %}
{% highlight css tabtitle="CSS" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
{% endhighlight %}
{% endtabs %}

The following code shows how to enable magnification and zooming operations from the editor instance.

{% tabs %}
{% highlight js tabtitle="Composition API (~/src/App.vue)" %}

<template>
  <div class="control-section">
    <button type="button" @click="zoomIn">Zoom in</button>
    <button type="button" @click="zoomOut">Zoom out</button>
    <button type="button" @click="setZoom">Set 150%</button>
    <ejs-pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" ref="pptxeditor" :enableMagnification="true"></ejs-pptxeditor>
  </div>
</template>
<script setup>
import { ref, provide } from 'vue';
import {
  PptxEditorComponent as EjsPptxeditor,
  Magnification
} from '@syncfusion/ej2-vue-pptxeditor';

const pptxeditor = ref(null);
provide('PptxEditor', [Magnification]);

const zoomIn = () => pptxeditor.value.ej2Instances.zoomIn();
const zoomOut = () => pptxeditor.value.ej2Instances.zoomOut();
const setZoom = () => pptxeditor.value.ej2Instances.setZoom(150);
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% highlight js tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <button type="button" @click="zoomIn">Zoom in</button>
        <button type="button" @click="zoomOut">Zoom out</button>
        <button type="button" @click="setZoom">Set 150%</button>
        <ejs-pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" ref="pptxeditor" :enableMagnification="true"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, Magnification } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Magnification]
    },
    methods: {
        zoomIn() {
            this.$refs.pptxeditor.ej2Instances.zoomIn();
        },
        zoomOut() {
            this.$refs.pptxeditor.ej2Instances.zoomOut();
        },
        setZoom() {
            this.$refs.pptxeditor.ej2Instances.setZoom(150);
        }
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% endtabs %}

[zoomIn](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomin) and [zoomOut](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomout) change the current zoom by 10 percentage points. [setZoom](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#setzoom) sets an absolute percentage. [zoomTo100](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomto100) sets the zoom to 100%.

## Zooming via fit to window

**Fit to Window** scales the whole slide so it fits in the view area. Use it from:

* The fit icon on the status bar.
* **View** > **Fit to Window**.
* **View** > **Zoom** > **Fit to window**.
* **Status Bar** > **Fit to Window**.

The following code fits the slide to the window from the editor instance.

{% tabs %}
{% highlight js tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <button type="button" @click="fitToWindow">Fit to window</button>
        <ejs-pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" ref="pptxeditor" :enableMagnification="true"></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { ref, provide } from 'vue';
import {
    PptxEditorComponent as EjsPptxeditor,
    Magnification
} from '@syncfusion/ej2-vue-pptxeditor';

const pptxeditor = ref(null);
provide('pptxeditor', [Magnification]);

const fitToWindow = () => pptxeditor.value.ej2Instances.fitToWindow();
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% highlight js tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <button type="button" @click="fitToWindow">Fit to window</button>
        <ejs-pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" ref="pptxeditor" :enableMagnification="true"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, Magnification } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Magnification]
    },
    methods: {
        fitToWindow() {
            this.$refs.pptxeditor.ej2Instances.fitToWindow();
        }
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>
{% endhighlight %}
{% endtabs %}

## Zooming via ribbon

The **View** tab **Zoom** group provides:

| Command | Behavior |
| --- | --- |
| Zoom > Fit to window | Fits the whole slide in the view area. |
| Zoom > Fit to width | Fits the slide width in the view area. |
| Zoom > 200%, 150%, 100%, 75%, 50% | Sets that zoom percentage. |
| Zoom > Zoom... | Opens the Zoom dialog for fit options, presets, and a custom percentage. |
| Fit to Window | Fits the whole slide in the view area. |

## Zoom change event

The [zoomChange](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomchange) event is raised after the effective zoom percentage changes. `zoomType` is `percentage` for [setZoom](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#setzoom), [zoomIn](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomin), [zoomOut](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomout), and [zoomTo100](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#zoomto100), and `fit` for a fit layout.

{% tabs %}
{% highlight js tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" :enableMagnification="true" :zoomChange="onZoomChange"></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { provide } from 'vue';
import {
    PptxEditorComponent as EjsPptxeditor,
    Magnification
} from '@syncfusion/ej2-vue-pptxeditor';

provide('pptxeditor', [Magnification]);

const onZoomChange = (args) => {
    // args.previousZoom, args.newZoom, args.zoomType
    console.log(args.previousZoom + ' -> ' + args.newZoom);
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight js tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" :enableMagnification="true" :zoomChange="onZoomChange"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, Magnification } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Magnification]
    },
    methods: {
        onZoomChange(args) {
            // args.previousZoom, args.newZoom, args.zoomType
            console.log(args.previousZoom + ' -> ' + args.newZoom);
        }
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

## Enable or disable zooming

Zoom APIs and the status-bar zoom controls are active only when the `Magnification` module is provided and [enableMagnification](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#enablemagnification) is `true`. Set [enableMagnification](https://ej2.syncfusion.com/vue/documentation/api/pptxeditor/index-default#enablemagnification) to `false` to make disable zooming. The status-bar fit button, zoom step buttons, and zoom slider stay visible but are disabled.

{% tabs %}
{% highlight js tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <button @click="disableZoom">Disable zoom</button>
        <button @click="enableZoom">Enable zoom</button>
        <ejs-pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" ref="pptxeditor" :enableMagnification="true"></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { provide, ref } from 'vue';
import {
    PptxEditorComponent as EjsPptxeditor,
    Magnification,
    Toolbar
} from '@syncfusion/ej2-vue-pptxeditor';

const pptxeditor = ref(null);
provide('pptxeditor', [Magnification, Toolbar]);

const disableZoom = () => {
    pptxeditor.value.ej2Instances.enableMagnification = false;
};
const enableZoom = () => {
    pptxeditor.value.ej2Instances.enableMagnification = true;
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight js tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <button @click="disableZoom">Disable zoom</button>
        <button @click="enableZoom">Enable zoom</button>
        <ejs-pptxeditor documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx" ref="pptxeditor" :enableMagnification="true"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, Magnification, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Magnification, Toolbar]
    },
    methods: {
        disableZoom() {
            this.$refs.pptxeditor.ej2Instances.enableMagnification = false;
        },
        enableZoom() {
            this.$refs.pptxeditor.ej2Instances.enableMagnification = true;
        }
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}
