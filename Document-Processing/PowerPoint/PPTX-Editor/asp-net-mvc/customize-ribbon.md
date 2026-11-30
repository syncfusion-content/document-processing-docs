---
layout: post
title: Ribbon in ASP.NET MVC PPTX Editor | Syncfusion
description: Customize the ribbon in the ASP.NET MVC PPTX Editor, including layouts, tabs, groups, items, and enabling or disabling the ribbon.
control: Ribbon
platform: document-processing
documentation: ug
domainurl:
---

# Ribbon in ASP.NET MVC PPTX Editor

The ASP.NET MVC PPTX Editor provides a Ribbon interface similar to Microsoft PowerPoint. The Ribbon UI is organized into tabs and groups, allowing users to open, export, and print presentations, inspect the current selection, start a slide show, and switch between different views.

The ribbon is available when the `Toolbar` module is injected and `enableToolbar` is `true`. By default, `enableToolbar` is `true` and `ribbonLayout` is `Simplified`.

## Enable the ribbon

The following code shows how to enable the ribbon in the PPTX Editor.

```aspx-cs
@Html.EJS().PptxEditor("pptxeditor").EnableToolbar(true).Render()
<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar);
</script>
```


## Ribbon layouts

The PPTX Editor provides two ribbon layouts:

* **Classic** - Traditional Office-style ribbon with grouped commands.
* **Simplified** - Compact ribbon layout. This is the default mode.

The following code shows how to configure the Classic ribbon layout.

```aspx-cs
@Html.EJS().PptxEditor("pptxeditor").EnableToolbar(true).RibbonLayout("Classic").Render()
<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar);
</script>
```

The following code shows how to configure the Simplified ribbon layout.

```aspx-cs
@Html.EJS().PptxEditor("pptxeditor").EnableToolbar(true).RibbonLayout("Simplified").Render()
<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar);
</script>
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

```js
var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];

// Hide the View tab.
pptxEditor.hideRibbonTab(ej.pptxeditor.RibbonTabId.View);

// Show the View tab.
pptxEditor.showRibbonTab(ej.pptxeditor.RibbonTabId.View);

// Hide a custom tab by its id.
pptxEditor.hideRibbonTab('custom_tab');
```

`disableRibbonTab` keeps the tab header visible but not selectable. `enableRibbonTab` makes it selectable again.

```js
pptxEditor.disableRibbonTab(ej.pptxeditor.RibbonTabId.SlideShow);
pptxEditor.enableRibbonTab(ej.pptxeditor.RibbonTabId.SlideShow);
```

### Add a tab

`addRibbonTab` inserts a tab. Pass an existing tab ID as the second argument to insert the new tab before that tab. Omit the second argument to append the tab.

```aspx-cs
<button id="add-tab">Add tab</button>
@Html.EJS().PptxEditor("pptxeditor").EnableToolbar(true).Render()
<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar);

    document.getElementById('add-tab').onclick = function () {
        var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];
        var ribbonTab = {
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
                            clicked: function () {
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
        // pptxEditor.addRibbonTab(ribbonTab, ej.pptxeditor.RibbonTabId.View);
    });
</script>
```

Set `visible` to `false` on the tab to add it hidden. Call `showRibbonTab` with the same `id` to show it later.

## Group customization

You can show, hide, enable, disable, or add groups on a tab.

Built-in groups:

| Group | Tab | ID |
| --- | --- |
| Clipboard | Home | `RibbonGroupId.Clipboard` (`pptx-ribbon-group-clipboard`) |
| Font | Home | `RibbonGroupId.Font` (`pptx-ribbon-group-font`) |
| Start Slide Show | Slide Show | `RibbonGroupId.StartSlideShow` (`pptx-ribbon-group-start-slide-show`) |
| Presenter | Slide Show | `RibbonGroupId.Presenter` (`pptx-ribbon-group-presenter`) |
| Show | View | `RibbonGroupId.Show` (`pptx-ribbon-group-show`) |
| Zoom | View | `RibbonGroupId.Zoom` (`pptx-ribbon-group-zoom`) |

### Show or hide a group

The PPTX Editor provides the `showRibbonGroup` and `hideRibbonGroup` APIs to show or hide existing ribbon groups within a tab using the group ID.

The following code example demonstrates how to show or hide a built-in or custom ribbon group:

```js
var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];

// Hide the Home Font group.
pptxEditor.hideRibbonGroup(ej.pptxeditor.RibbonGroupId.Font);

// Show the Home Font group.
pptxEditor.showRibbonGroup(ej.pptxeditor.RibbonGroupId.Font);

// Hide a custom group by its id.
pptxEditor.hideRibbonGroup('custom_group');
```

`disableRibbonGroup` and `enableRibbonGroup` leave the group visible and change whether its commands can be used.

```js
pptxEditor.disableRibbonGroup(ej.pptxeditor.RibbonGroupId.Clipboard);
pptxEditor.enableRibbonGroup(ej.pptxeditor.RibbonGroupId.Clipboard);
```

### Add a group

The PPTX Editor provides the `addRibbonGroup` API to add a custom ribbon group to a tab. Specify an existing group ID as the third argument to insert the group before it. If not provided, the group is appended to the end of the tab.

```aspx-cs
<button id="add-group">Add group</button>
@Html.EJS().PptxEditor("pptxeditor").EnableToolbar(true).Render()
<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar);

    document.getElementById('add-group').onclick = function () {
        var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];
        var ribbonGroup = {
            id: 'custom_group',
            header: 'Custom Group',
            items: [
                {
                    id: 'custom_about',
                    text: 'About',
                    iconCss: 'e-icons e-circle-info',
                    clicked: function () {
                        // Call your custom code here
                    }
                }
            ]
        };
        // Add the group at the end of the Home tab.
        pptxEditor.addRibbonGroup(ej.pptxeditor.RibbonTabId.Home, ribbonGroup);

        // Add the group before the Font group.
        // pptxEditor.addRibbonGroup(ej.pptxeditor.RibbonTabId.Home, ribbonGroup, ej.pptxeditor.RibbonGroupId.Font);
    });
</script>
```


## Item customization

You can customize individual ribbon items by showing, hiding, enabling, disabling, or adding them. Use `RibbonItemId` for built-in commands or the `id` assigned to a custom item.

### Show or hide an item

The PPTX Editor provides the `showRibbonItem` and `hideRibbonItem` APIs to show or hide existing ribbon items. You can specify either a built-in RibbonItemId or the id of a custom ribbon item.

The following code example demonstrates how to show or hide a ribbon item:

```js
var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];

// Hide Copy on the Home tab.
pptxEditor.hideRibbonItem(ej.pptxeditor.RibbonItemId.Copy);

// Show Copy.
pptxEditor.showRibbonItem(ej.pptxeditor.RibbonItemId.Copy);

// Hide a custom item by its id.
pptxEditor.hideRibbonItem('custom_item');
```

### Enable or disable an item

```js
var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];

// Disable Copy.
pptxEditor.disableRibbonItem(ej.pptxeditor.RibbonItemId.Copy);

// Enable Copy.
pptxEditor.enableRibbonItem(ej.pptxeditor.RibbonItemId.Copy);

// Disable a custom item by its id.
pptxEditor.disableRibbonItem('custom_item');
```

Disabling a ribbon item does not change the matching editor property. `disableRibbonItem(RibbonItemId.Download)` disables the Export menu item. Setting `enableDownload` to `false` is the editor-level gate, and the editor reapplies it to Export when that property changes.

### Add an item

The PPTX Editor provides the `addRibbonItem` API, which allows you to add a custom ribbon item to a group. You can specify an existing item ID as the third argument to insert the new item before that item. If the third argument is not provided, the item is added to the end of the group. The new item is added to the group's first collection.

```aspx-cs
<button id="add-item">Add item</button>
@Html.EJS().PptxEditor("pptxeditor").EnableToolbar(true).Render()
<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar);

    document.getElementById('add-item').onclick = function () {
        var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];
        var ribbonItem = {
            id: 'custom_item',
            text: 'About',
            iconCss: 'e-icons e-circle-info',
            tooltip: 'About this editor',
            clicked: function () {
                // Call your custom code here
            }
        };
        // Add the item at the end of the Home Clipboard group.
        pptxEditor.addRibbonItem(ej.pptxeditor.RibbonGroupId.Clipboard, ribbonItem);

        // Add the item before Copy.
        // pptxEditor.addRibbonItem(ej.pptxeditor.RibbonGroupId.Clipboard, ribbonItem, ej.pptxeditor.RibbonItemId.Copy);
    });
</script>
```

Custom items added with this method are buttons. The built-in ribbon uses combo boxes and drop-downs for font and zoom, but those item types are not part of the public item descriptor.

## Enable or disable the ribbon

The ribbon is rendered only when the `Toolbar` module is injected and `enableToolbar` is `true`. Set `enableToolbar` to `false` and call `dataBind()` to remove it. Set it back to `true` to show it again.

```aspx-cs
<button id="disable-ribbon">Disable ribbon</button>
<button id="enable-ribbon">Enable ribbon</button>
@Html.EJS().PptxEditor("pptxeditor").EnableToolbar(true).Render()
<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Toolbar);

    document.getElementById('disable-ribbon').onclick = function () {
        var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];
        pptxEditor.enableToolbar = false;
        pptxEditor.dataBind();
    };
    document.getElementById('enable-ribbon').onclick = function () {
        var pptxEditor = document.getElementById('pptxeditor').ej2_instances[0];
        pptxEditor.enableToolbar = true;
        pptxEditor.dataBind();
    };
</script>
```

While `enableToolbar` is `false`, the ribbon customization methods do nothing. Call them again after the ribbon is enabled.


