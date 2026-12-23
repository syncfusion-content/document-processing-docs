---
layout: post
title: Ribbon in React PPTX Editor | Syncfusion
description: Customize the ribbon in the React PPTX Editor, including layouts, the File menu, tabs, groups, items, and enabling or disabling the ribbon.
control: Ribbon
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Ribbon in React PPTX Editor

The React PPTX Editor provides a Ribbon interface similar to Microsoft PowerPoint. The Ribbon UI is organized into tabs and groups, allowing users to open, export, and print presentations, inspect the current selection, start a slide show, and switch between different views.

The ribbon is available when the `Toolbar` module is injected and `enableToolbar` is `true`. By default, `enableToolbar` is `true` and `ribbonLayout` is `Simplified`.

N> Inject the `Editor` module to enable the editing-related ribbon items.

![Ribbon](../images/Ribbon.png)

## Enable the ribbon

To enable the ribbon, inject the `Toolbar` module and add the dependent component styles from the **../node_modules/@syncfusion** package folder. Add the style references in **src/App.css**.

{% tabs %}
{% highlight css tabtitle="styles.css" %}
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
{% endhighlight %}
{% endtabs %}

The following code shows how to enable the ribbon in the PPTX Editor.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(Toolbar);

function Default() {
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    enableToolbar={true}
                />
            </div>
        </div>
    );
}
export default Default;

const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% endtabs %}

## Ribbon layouts

The PPTX Editor provides two ribbon layouts:

* **Classic** - Traditional Office-style ribbon with grouped commands.
* **Simplified** - Compact ribbon layout. This is the default mode.

The following code shows how to configure the Classic ribbon layout.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(Toolbar);

function Default() {
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    enableToolbar={true}
                    ribbonLayout="Classic"
                />
            </div>
        </div>
    );
}
export default Default;

const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% endtabs %}

You can also switch the layout after the component is created:

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
pptxEditor.current.ribbonLayout = 'Simplified';
pptxEditor.current.dataBind();
{% endhighlight %}
{% endtabs %}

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

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { RibbonTabId } from '@syncfusion/ej2-react-pptxeditor';

// Show the View tab.
pptxEditor.current.showRibbonTab(RibbonTabId.View);

// Hide the View tab.
pptxEditor.current.hideRibbonTab(RibbonTabId.View);

// Hide a custom tab by its id.
pptxEditor.current.hideRibbonTab('custom_tab');
{% endhighlight %}
{% endtabs %}

`disableRibbonTab` keeps the tab header visible but not selectable. `enableRibbonTab` makes it selectable again.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
pptxEditor.current.disableRibbonTab(RibbonTabId.SlideShow);
pptxEditor.current.enableRibbonTab(RibbonTabId.SlideShow);
{% endhighlight %}
{% endtabs %}

### Add a tab

`addRibbonTab` inserts a `RibbonTabInfo` tab. Pass an existing tab ID as the second argument to insert the new tab before that tab. Omit the second argument to append the tab. Invoke the method from a button click handler or any custom action after the PPTX Editor instance is available.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { PptxEditorComponent, Toolbar, RibbonTabId } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(Toolbar);

function Default() {
    const pptxEditor = React.useRef<PptxEditorComponent | null>(null);
    React.useEffect(() => {
        const editor = pptxEditor.current;
        if (!editor) {
            return;
        }
        setTimeout(() => {
            const ribbonTab = {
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
            editor.addRibbonTab(ribbonTab);

            // Add the tab before the View tab.
            // editor.addRibbonTab(ribbonTab, RibbonTabId.View);
        }, 100);
    }, []);
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    ref={pptxEditor}
                    enableToolbar={true}
                />
            </div>
        </div>
    );
}
export default Default;

const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% endtabs %}

Set `visible` to `false` on the tab to add it hidden. Call `showRibbonTab` with the same `id` to show it later.

## Group customization

You can customize ribbon groups by showing, hiding, enabling, disabling, or adding groups within a tab.

### Show or hide a group

The PPTX Editor provides the `showRibbonGroup` and `hideRibbonGroup` APIs to show or hide existing ribbon groups within a tab using the group ID.

The following code example demonstrates how to show or hide a built-in or custom ribbon group:

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { RibbonGroupId } from '@syncfusion/ej2-react-pptxeditor';

// Show the Home Font group.
pptxEditor.current.showRibbonGroup(RibbonGroupId.Font);

// Hide the Home Font group.
pptxEditor.current.hideRibbonGroup(RibbonGroupId.Font);

// Hide a custom group by its id.
pptxEditor.current.hideRibbonGroup('custom_group');
{% endhighlight %}
{% endtabs %}

`disableRibbonGroup` and `enableRibbonGroup` leave the group visible and change whether its commands can be used.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
pptxEditor.current.disableRibbonGroup(RibbonGroupId.Clipboard);
pptxEditor.current.enableRibbonGroup(RibbonGroupId.Clipboard);
{% endhighlight %}
{% endtabs %}

### Add a group

The PPTX Editor provides the `addRibbonGroup` API to add a custom ribbon group to a tab. Specify an existing group ID as the third argument to insert the group before it. If not provided, the group is appended to the end of the tab.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { PptxEditorComponent, Toolbar, RibbonTabId, RibbonGroupId } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(Toolbar);

function Default() {
    const pptxEditor = React.useRef<PptxEditorComponent | null>(null);
    React.useEffect(() => {
        const editor = pptxEditor.current;
        if (!editor) {
            return;
        }
        setTimeout(() => {
            const ribbonGroup = {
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
            editor.addRibbonGroup(RibbonTabId.Home, ribbonGroup);

            // Add the group before the Font group.
            // editor.addRibbonGroup(RibbonTabId.Home, ribbonGroup, RibbonGroupId.Font);
        }, 100);
    }, []);
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    ref={pptxEditor}
                    enableToolbar={true}
                />
            </div>
        </div>
    );
}
export default Default;

const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% endtabs %}


## Item customization

You can customize individual ribbon items by showing, hiding, enabling, disabling, or adding them. Use `RibbonItemId` for built-in commands or the `id` assigned to a custom item.

### Show or hide an item

The PPTX Editor provides the `showRibbonItem` and `hideRibbonItem` APIs to show or hide existing ribbon items. You can specify either a built-in RibbonItemId or the id of a custom ribbon item.

The following code example demonstrates how to show or hide a ribbon item:

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { RibbonItemId } from '@syncfusion/ej2-react-pptxeditor';

// Show Copy.
pptxEditor.current.showRibbonItem(RibbonItemId.Copy);

// Hide Copy on the Home tab.
pptxEditor.current.hideRibbonItem(RibbonItemId.Copy);

// Hide a custom item by its id.
pptxEditor.current.hideRibbonItem('custom_item');
{% endhighlight %}
{% endtabs %}

### Enable or disable an item

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { RibbonItemId } from '@syncfusion/ej2-react-pptxeditor';

// Enable Copy.
pptxEditor.current.enableRibbonItem(RibbonItemId.Copy);

// Disable Copy.
pptxEditor.current.disableRibbonItem(RibbonItemId.Copy);

// Disable a custom item by its id.
pptxEditor.current.disableRibbonItem('custom_item');
{% endhighlight %}
{% endtabs %}

Disabling a ribbon item does not change the matching editor property. `disableRibbonItem(RibbonItemId.Download)` disables the Export menu item. Setting `enableDownload` to `false` is the editor-level gate, and the editor reapplies it to Export when that property changes.

### Restrict copying and downloading presentations

Set the `enableCopy` and `enableDownload` properties to `false` to disable the built-in copying and presentation download operations. Set `enableTextSelection` to `false` to disable text selection on the main slide surface.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
<PptxEditorComponent
    enableCopy={false}
    enableTextSelection={false}
    enableDownload={false}
/>
{% endhighlight %}
{% endtabs %}

To prevent copying through keyboard shortcuts, refer to [Prevent the default keyboard shortcut](#prevent-the-default-keyboard-shortcut).

These properties control the operations available within the PPTX Editor. Access to the original presentation files must be managed through application-level authorization.

### Add an item

The PPTX Editor provides the `addRibbonItem` API, which allows you to add a custom ribbon item to a group using a `RibbonItemInfo` configuration. You can specify an existing item ID as the third argument to insert the new item before that item. If the third argument is not provided, the item is added to the end of the group. The new item is added to the group's first collection.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { PptxEditorComponent, Toolbar, RibbonGroupId, RibbonItemId } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(Toolbar);

function Default() {
    const pptxEditor = React.useRef<PptxEditorComponent | null>(null);
    React.useEffect(() => {
        const editor = pptxEditor.current;
        if (!editor) {
            return;
        }
        setTimeout(() => {
            const ribbonItem = {
                id: 'custom_item',
                text: 'About',
                iconCss: 'e-icons e-circle-info',
                tooltip: 'About this editor',
                clicked: () => {
                    // Call your custom code here
                }
            };
            // Add the item at the end of the Home Clipboard group.
            editor.addRibbonItem(RibbonGroupId.Clipboard, ribbonItem);

            // Add the item before Copy.
            // editor.addRibbonItem(RibbonGroupId.Clipboard, ribbonItem, RibbonItemId.Copy);
        }, 100);
    }, []);
    return (
        <div className="control-pane">
            <div className="control-section">
                <PptxEditorComponent
                    id="pptx-editor"
                    ref={pptxEditor}
                    enableToolbar={true}
                />
            </div>
        </div>
    );
}
export default Default;

const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% endtabs %}

Custom items added with this method are buttons. The built-in ribbon uses combo boxes and drop-downs for font and zoom, but those item types are not part of `RibbonItemInfo`.

## Enable or disable the ribbon

The ribbon is rendered only when the `Toolbar` module is injected and `enableToolbar` is `true`. Set `enableToolbar` to `false` and call `dataBind()` to remove it. Set it back to `true` to show it again.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { PptxEditorComponent, Toolbar } from '@syncfusion/ej2-react-pptxeditor';

PptxEditorComponent.Inject(Toolbar);

function Default() {
    const pptxEditor = React.useRef<PptxEditorComponent | null>(null);
    const disableRibbon = () => {
        const editor = pptxEditor.current;
        if (!editor) return;
        editor.enableToolbar = false;
        editor.dataBind();
    };
    const enableRibbon = () => {
        const editor = pptxEditor.current;
        if (!editor) return;
        editor.enableToolbar = true;
        editor.dataBind();
    };
    return (
        <div className="control-pane">
            <div className="control-section">
                <button onClick={disableRibbon}>Disable ribbon</button>
                <button onClick={enableRibbon}>Enable ribbon</button>
                <PptxEditorComponent
                    id="pptx-editor"
                    ref={pptxEditor}
                    enableToolbar={true}
                />
            </div>
        </div>
    );
}
export default Default;

const root = createRoot(document.getElementById('sample'));
root.render(<Default />);
{% endhighlight %}
{% endtabs %}

While `enableToolbar` is `false`, the ribbon customization methods do nothing. Call them again after the ribbon is enabled.


