---
layout: post
title: Slide Show in Vue PPTX Editor | Syncfusion
description: Slide Show in Vue PPTX Editor starts a presentation from the beginning, from the current slide, or in Presenter View.
control: SlideShow
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Slide Show in Vue PPTX Editor

The Slide Show tab allows you to present the loaded presentation in full-screen mode. It includes the following options:

**From Beginning** - Starts the slide show from the first slide.
**From Current Slide** - Starts the slide show from the currently selected slide.
**Presenter View** - Opens Presenter View with speaker notes and presentation controls.

These options are also available from the Present dropdown.

Slide Show functionality is available only when the `SlideShow` module is injected and `enableSlideShow` is set to true. The default value of `enableSlideShow` is `true`. If the module is not injected or enableSlideShow is set to false, Slide Show commands are unavailable. These commands also have no effect when no presentation is loaded.

N> Slides are rendered using HTML, CSS, and SVG. PowerPoint slide transitions and animations are currently not supported during Slide Show playback.

## From Beginning

**From Beginning** starts the presentation at the first slide.

The following example injects the `SlideShow` module and starts the presentation from the first slide after the presentation is created.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div id="app">
        <ejs-pptxeditor
            ref="pptxeditor"
            :enableSlideShow="true"
            height="590px"
            style="width: 100%;"
            :documentPath="documentPath">
        </ejs-pptxeditor>
    </div>
</template>

<script setup>
import { onMounted, provide, ref } from "vue";
import {
    PptxEditorComponent as EjsPptxeditor,
    SlideShow
} from "@syncfusion/ej2-vue-pptxeditor";

const pptxeditor = ref(null);

const documentPath =
    "https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx";

// Inject SlideShow module
provide("pptxeditor", [SlideShow]);

onMounted(() => {
    setTimeout(() => {
        pptxeditor.value.startSlideShowFromBeginning();
    }, 1000);
});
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
            :enableSlideShow="true"
            height="590px"
            style="width: 100%;"
            :documentPath="documentPath">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    data() {
        return {
            documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
        };
    },

    provide: {
        pptxeditor: [SlideShow]
    },

    mounted() {
        setTimeout(() => {
            this.$refs.pptxeditor.startSlideShowFromBeginning();
        }, 1000);
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

## From Current Slide

**From Current Slide** starts the presentation at the slide that is currently selected in the editor.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div id="app">
        <ejs-pptxeditor
            ref="pptxeditor"
            :enableSlideShow="true"
            height="590px"
            style="width: 100%;"
            :documentPath="documentPath">
        </ejs-pptxeditor>
    </div>
</template>

<script setup>
import { onMounted, provide, ref } from "vue";
import {
    PptxEditorComponent as EjsPptxeditor,
    SlideShow
} from "@syncfusion/ej2-vue-pptxeditor";

const pptxeditor = ref(null);

const documentPath =
    "https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx";

// Inject SlideShow module
provide("pptxeditor", [SlideShow]);

onMounted(() => {
    setTimeout(() => {
        pptxeditor.value.startSlideShowFromCurrent();
    }, 1000);
});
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
            :enableSlideShow="true"
            height="590px"
            style="width: 100%;"
            :documentPath="documentPath">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    data() {
        return {
            documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
        };
    },

    provide: {
        pptxeditor: [SlideShow]
    },

    mounted() {
        setTimeout(() => {
            this.$refs.pptxeditor.startSlideShowFromCurrent();
        }, 1000);
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

## Presenter View

**Presenter View** opens the presenter panel for the currently running presentation. If a slide show is not already running, the PPTX Editor automatically starts the presentation from the current slide and then opens Presenter View.

Presenter View provides the following information and controls:

* Current slide preview
* Next slide preview
* Speaker notes (when available)
* Presentation timer
* Slide counter
* Previous slide navigation
* Next slide navigation
* Jump-to-slide navigation

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div id="app">
        <ejs-pptxeditor
            ref="pptxeditor"
            :enableSlideShow="true"
            height="590px"
            style="width: 100%;"
            :documentPath="documentPath">
        </ejs-pptxeditor>
    </div>
</template>

<script setup>
import { onMounted, provide, ref } from "vue";
import {
    PptxEditorComponent as EjsPptxeditor,
    SlideShow
} from "@syncfusion/ej2-vue-pptxeditor";

const pptxeditor = ref(null);

const documentPath =
    "https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx";

// Inject SlideShow module
provide("pptxeditor", [SlideShow]);

onMounted(() => {
    setTimeout(() => {
        pptxeditor.value.startPresenterView();
    }, 1000);
});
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
            :enableSlideShow="true"
            height="590px"
            style="width: 100%;"
            :documentPath="documentPath">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    data() {
        return {
            documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
        };
    },

    provide: {
        pptxeditor: [SlideShow]
    },

    mounted() {
        setTimeout(() => {
            this.$refs.pptxeditor.startPresenterView();
        }, 1000);
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}


## Present Dropdown

The **Present** dropdown in the Slide Show toolbar provides the same three options: **From Beginning**, **From Current Slide**, and **Presenter View**.

## Enable or Disable Slide Show

The following example demonstrates how to disable the slide show. `enableSlideShow` controls whether Slide Show is available. The default value is `true`, so Slide Show works when the `SlideShow` module is injected. Set `enableSlideShow` to `false` to disable it. Slide Show actions then have no effect.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div id="app">
        <ejs-pptxeditor
            ref="pptxeditor"
            :enableSlideShow="false"
            height="590px"
            style="width: 100%;"
            :documentPath="documentPath">
        </ejs-pptxeditor>
    </div>
</template>

<script setup>
import { provide } from "vue";
import {
    PptxEditorComponent as EjsPptxeditor,
    SlideShow
} from "@syncfusion/ej2-vue-pptxeditor";

const documentPath =
    "https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx";

// Inject SlideShow module
provide("pptxeditor", [SlideShow]);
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
            :enableSlideShow="false"
            height="590px"
            style="width: 100%;"
            :documentPath="documentPath">
        </ejs-pptxeditor>
    </div>
</template>

<script>
import { PptxEditorComponent, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    name: "App",

    components: {
        "ejs-pptxeditor": PptxEditorComponent
    },

    data() {
        return {
            documentPath: 'https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx'
        };
    },

    provide: {
        pptxeditor: [SlideShow]
    }
}
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}
