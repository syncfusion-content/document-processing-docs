---
layout: post
title: Ribbon in Vue PPTX Editor | Syncfusion
description: Customize the ribbon in the Vue PPTX Editor, including layouts, tabs, groups, items, and enabling or disabling the ribbon.
control: Ribbon
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Ribbon in Vue PPTX Editor

The Vue PPTX Editor provides a Ribbon interface similar to Microsoft PowerPoint. The Ribbon UI is organized into tabs and groups, allowing users to open, export, and print presentations, inspect the current selection, start a slide show, and switch between different views.

The ribbon is available when the `Toolbar` module is provided and `enableToolbar` is `true`. By default, `enableToolbar` is `true` and `ribbonLayout` is `Simplified`.

N> Inject the `Editor` module to enable the editing-related ribbon items.

![Ribbon](../images/Ribbon.png)

## Enable the ribbon

To enable the ribbon, provide the `Toolbar` module and add the dependent component styles from the **../node_modules/@syncfusion** package folder. Add the style references in **src/App.css**.

```
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
```

The following code shows how to enable the ribbon in the PPTX Editor.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true"></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';
import { provide } from 'vue';

provide('pptxeditor', [Toolbar]);
</script>


<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Toolbar]
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

## Ribbon layouts

The PPTX Editor provides two ribbon layouts:

* **Classic** - A traditional Office-like ribbon with group headers and a larger command layout.
* **Simplified** - A compact ribbon. This is the default.

The following code shows how to configure the Classic ribbon layout.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true" ribbonLayout="Classic"></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';
import { provide } from 'vue';

provide('pptxeditor', [Toolbar]);
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true" ribbonLayout="Classic"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Toolbar]
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

You can also switch the layout after the component is created:

```
let pptxEditor = this.$refs.pptxeditor.ej2Instances;
pptxEditor.ribbonLayout = 'Simplified';
pptxEditor.dataBind();
```

## Tab customization

You can customize the ribbon tabs in the PPTX Editor by showing, hiding, or adding tabs based on your application's requirements.

The built-in tabs are:

| Tab | ID |
| --- | --- |
| Home | `RibbonTabId.Home` (`pptx-ribbon-tab-home`) |
| Slide Show | `RibbonTabId.SlideShow` (`pptx-ribbon-tab-slideshow`) |
| View | `RibbonTabId.View` (`pptx-ribbon-tab-view`) |

N> The File option is a menu, not a ribbon tab. Therefore, tab customization methods do not apply to it.

### Show or hide a tab

You can show or hide built-in and custom ribbon tabs in the PPTX Editor using the `showRibbonTab` and `hideRibbonTab` methods.

The PPTX Editor provides the `showRibbonTab` and `hideRibbonTab` APIs to control the visibility of ribbon tabs using either the built-in RibbonTabId values or a custom tab ID.

The following code example demonstrates how to show or hide an existing ribbon tab using a built-in RibbonTabId or a custom tab ID.

```
import { RibbonTabId } from '@syncfusion/ej2-vue-pptxeditor';

let pptxEditor = this.$refs.pptxeditor.ej2Instances;

// Show the View tab.
pptxEditor.showRibbonTab(RibbonTabId.View);

// Hide the View tab.
pptxEditor.hideRibbonTab(RibbonTabId.View);

// Hide a custom tab by its id.
pptxEditor.hideRibbonTab('custom_tab');
```

`disableRibbonTab` keeps the tab header visible but not selectable. `enableRibbonTab` makes it selectable again.

```
pptxEditor.disableRibbonTab(RibbonTabId.SlideShow);
pptxEditor.enableRibbonTab(RibbonTabId.SlideShow);
```

### Add a tab

`addRibbonTab` inserts a `RibbonTabInfo` tab. Pass an existing tab ID as the second argument to insert the new tab before that tab. Omit the second argument to append the tab. Invoke the method from a button click handler or any custom action after the PPTX Editor instance is available.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true"></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { PptxEditorComponent as EjsPptxeditor, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';
import { onMounted, provide, ref } from 'vue';

const pptxeditor = ref(null);
provide('pptxeditor', [Toolbar]);

onMounted(() => {
    setTimeout(() => {
        let pptxEditor = pptxeditor.value.ej2Instances;
        let ribbonTab = {
            header: 'Custom Tab',
            id: 'custom_tab',
            groups: [
                {
                    id: 'custom_group',
                    header: 'Custom Group',
                    items: [
                        {
                            id: 'custom_new',
                            text: 'About',
                            iconCss: 'e-icons e-circle-info',
                            clicked: () => {
                                // Call your custom code here
                            }
                        }
                    ]
                }
            ]
        };
        // Add the tab at the end of the ribbon.
        pptxEditor.addRibbonTab(ribbonTab);

        // Add the tab before the View tab.
        // pptxEditor.addRibbonTab(ribbonTab, RibbonTabId.View);
    }, 100);
});
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Toolbar]
    },
    mounted: function () {
        setTimeout(() => {
            let pptxEditor = this.$refs.pptxeditor.ej2Instances;
            let ribbonTab = {
                header: 'Custom Tab',
                id: 'custom_tab',
                groups: [
                    {
                        id: 'custom_group',
                        header: 'Custom Group',
                        items: [
                            {
                                id: 'custom_new',
                                text: 'About',
                                iconCss: 'e-icons e-circle-info',
                                clicked: () => {
                                    // Call your custom code here
                                }
                            }
                        ]
                    }
                ]
            };
            // Add the tab at the end of the ribbon.
            pptxEditor.addRibbonTab(ribbonTab);

            // Add the tab before the View tab.
            // pptxEditor.addRibbonTab(ribbonTab, RibbonTabId.View);
        }, 100);
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

Set `visible` to `false` on the tab to add it hidden. Call `showRibbonTab` with the same `id` to show it later.

## Group customization

You can customize ribbon groups by showing, hiding, enabling, disabling, or adding groups within a tab.

### Show or hide a group

The PPTX Editor provides the `showRibbonGroup` and `hideRibbonGroup` APIs to show or hide existing ribbon groups within a tab using the group ID.

The following code example demonstrates how to show or hide a built-in or custom ribbon group:

```
import { RibbonGroupId } from '@syncfusion/ej2-vue-pptxeditor';

let pptxEditor = this.$refs.pptxeditor.ej2Instances;

// Show the Home Font group.
pptxEditor.showRibbonGroup(RibbonGroupId.Font);

// Hide the Home Font group.
pptxEditor.hideRibbonGroup(RibbonGroupId.Font);

// Hide a custom group by its id.
pptxEditor.hideRibbonGroup('custom_group');
```

`disableRibbonGroup` and `enableRibbonGroup` leave the group visible and change whether its commands can be used.

```
pptxEditor.disableRibbonGroup(RibbonGroupId.Clipboard);
pptxEditor.enableRibbonGroup(RibbonGroupId.Clipboard);
```

### Add a group

The PPTX Editor provides the `addRibbonGroup` API to add a custom ribbon group to a tab. Specify an existing group ID as the third argument to insert the group before it. If not provided, the group is appended to the end of the tab.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true"></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { PptxEditorComponent as EjsPptxeditor, RibbonTabId, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';
import { onMounted, provide, ref } from 'vue';

const pptxeditor = ref(null);
provide('pptxeditor', [Toolbar]);

onMounted(() => {
    setTimeout(() => {
        let pptxEditor = pptxeditor.value.ej2Instances;
        let ribbonGroup = {
            id: 'custom_group',
            header: 'Custom Group',
            items: [
                {
                    id: 'custom_about',
                    text: 'About',
                    iconCss: 'e-icons e-circle-info',
                    clicked: () => {
                        // Call your custom code here
                    }
                }
            ]
        };
        // Add the group at the end of the Home tab.
        pptxEditor.addRibbonGroup(RibbonTabId.Home, ribbonGroup);

        // Add the group before the Font group.
        // pptxEditor.addRibbonGroup(RibbonTabId.Home, ribbonGroup, RibbonGroupId.Font);
    }, 100);
});
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, RibbonTabId, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Toolbar]
    },
    mounted: function () {
        setTimeout(() => {
            let pptxEditor = this.$refs.pptxeditor.ej2Instances;
            let ribbonGroup = {
                id: 'custom_group',
                header: 'Custom Group',
                items: [
                    {
                        id: 'custom_about',
                        text: 'About',
                        iconCss: 'e-icons e-circle-info',
                        clicked: () => {
                            // Call your custom code here
                        }
                    }
                ]
            };
            // Add the group at the end of the Home tab.
            pptxEditor.addRibbonGroup(RibbonTabId.Home, ribbonGroup);

            // Add the group before the Font group.
            // pptxEditor.addRibbonGroup(RibbonTabId.Home, ribbonGroup, RibbonGroupId.Font);
        }, 100);
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}


## Item customization

You can customize individual ribbon items by showing, hiding, enabling, disabling, or adding them. Use `RibbonItemId` for built-in commands or the `id` assigned to a custom item.

### Show or hide an item

The PPTX Editor provides the `showRibbonItem` and `hideRibbonItem` APIs to show or hide existing ribbon items. You can specify either a built-in RibbonItemId or the id of a custom ribbon item.

The following code example demonstrates how to show or hide a ribbon item:

```
import { RibbonItemId } from '@syncfusion/ej2-vue-pptxeditor';

let pptxEditor = this.$refs.pptxeditor.ej2Instances;

// Show Copy.
pptxEditor.showRibbonItem(RibbonItemId.Copy);

// Hide Copy on the Home tab.
pptxEditor.hideRibbonItem(RibbonItemId.Copy);

// Hide a custom item by its id.
pptxEditor.hideRibbonItem('custom_item');
```

### Enable or disable an item

```
import { RibbonItemId } from '@syncfusion/ej2-vue-pptxeditor';

let pptxEditor = this.$refs.pptxeditor.ej2Instances;

// Enable Copy.
pptxEditor.enableRibbonItem(RibbonItemId.Copy);

// Disable Copy.
pptxEditor.disableRibbonItem(RibbonItemId.Copy);

// Disable a custom item by its id.
pptxEditor.disableRibbonItem('custom_item');
```

Disabling a ribbon item does not change the matching editor property. `disableRibbonItem(RibbonItemId.Download)` disables the Export menu item. Setting `enableDownload` to `false` is the editor-level gate, and the editor reapplies it to Export when that property changes.

### Add an item

The PPTX Editor provides the `addRibbonItem` API, which allows you to add a custom ribbon item to a group using a `RibbonItemInfo` configuration. You can specify an existing item ID as the third argument to insert the new item before that item. If the third argument is not provided, the item is added to the end of the group. The new item is added to the group's first collection.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true"></ejs-pptxeditor>
    </div>
</template>
<script setup>
import { PptxEditorComponent as EjsPptxeditor, RibbonGroupId, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';
import { onMounted, provide, ref } from 'vue';

const pptxeditor = ref(null);
provide('pptxeditor', [Toolbar]);

onMounted(() => {
    setTimeout(() => {
        let pptxEditor = pptxeditor.value.ej2Instances;
        let ribbonItem = {
            id: 'custom_item',
            text: 'About',
            iconCss: 'e-icons e-circle-info',
            tooltip: 'About this editor',
            clicked: () => {
                // Call your custom code here
            }
        };
        // Add the item at the end of the Home Clipboard group.
        pptxEditor.addRibbonItem(RibbonGroupId.Clipboard, ribbonItem);

        // Add the item before Copy.
        // pptxEditor.addRibbonItem(RibbonGroupId.Clipboard, ribbonItem, RibbonItemId.Copy);
    }, 100);
});
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <ejs-pptxeditor ref="pptxeditor" :enableToolbar="true"></ejs-pptxeditor>
    </div>
</template>
<script>
import { PptxEditorComponent, RibbonGroupId, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Toolbar]
    },
    mounted: function () {
        setTimeout(() => {
            let pptxEditor = this.$refs.pptxeditor.ej2Instances;
            let ribbonItem = {
                id: 'custom_item',
                text: 'About',
                iconCss: 'e-icons e-circle-info',
                tooltip: 'About this editor',
                clicked: () => {
                    // Call your custom code here
                }
            };
            // Add the item at the end of the Home Clipboard group.
            pptxEditor.addRibbonItem(RibbonGroupId.Clipboard, ribbonItem);

            // Add the item before Copy.
            // pptxEditor.addRibbonItem(RibbonGroupId.Clipboard, ribbonItem, RibbonItemId.Copy);
        }, 100);
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

Custom items added with this method are buttons. The built-in ribbon uses combo boxes and drop-downs for font and zoom, but those item types are not part of `RibbonItemInfo`.

## Enable or disable the ribbon

The ribbon is rendered only when the `Toolbar` module is provided and `enableToolbar` is `true`. Set `enableToolbar` to `false` and call `dataBind()` to remove it. Set it back to `true` to show it again.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <button @click="disableRibbon">Disable ribbon</button>
        <button @click="enableRibbon">Enable ribbon</button>
        <PptxEditorComponent ref="pptxeditor" :enableToolbar="true"></PptxEditorComponent>
    </div>
</template>
<script setup>
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';
import { provide, ref } from 'vue';

const pptxeditor = ref(null);
provide('pptxeditor', [Toolbar]);

const disableRibbon = () => {
    let pptxEditor = pptxeditor.value.ej2Instances;
    pptxEditor.enableToolbar = false;
    pptxEditor.dataBind();
};
const enableRibbon = () => {
    let pptxEditor = pptxeditor.value.ej2Instances;
    pptxEditor.enableToolbar = true;
    pptxEditor.dataBind();
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
    <div class="control-section">
        <button @click="disableRibbon">Disable ribbon</button>
        <button @click="enableRibbon">Enable ribbon</button>
        <PptxEditorComponent ref="pptxeditor" :enableToolbar="true"></PptxEditorComponent>
    </div>
</template>
<script>
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-vue-pptxeditor';

export default {
    components: {
        'ejs-pptxeditor': PptxEditorComponent
    },
    provide: {
        pptxeditor: [Toolbar]
    },
    methods: {
        disableRibbon: function () {
            let pptxEditor = this.$refs.pptxeditor.ej2Instances;
            pptxEditor.enableToolbar = false;
            pptxEditor.dataBind();
        },
        enableRibbon: function () {
            let pptxEditor = this.$refs.pptxeditor.ej2Instances;
            pptxEditor.enableToolbar = true;
            pptxEditor.dataBind();
        }
    }
};
</script>

<style>
@import "@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
</style>

{% endhighlight %}
{% endtabs %}

While `enableToolbar` is `false`, the ribbon customization methods do nothing. Call them again after the ribbon is enabled.


