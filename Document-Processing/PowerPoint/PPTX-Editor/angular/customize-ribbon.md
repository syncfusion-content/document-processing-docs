---
layout: post
title: Ribbon in Angular PPTX Editor | Syncfusion
description: Customize the ribbon in the Angular PPTX Editor, including layouts, tabs, groups, items, and enabling or disabling the ribbon.
control: Ribbon
platform: document-processing
documentation: ug
domainurl: ##DomainURL##
---

# Ribbon in Angular PPTX Editor

The Angular PPTX Editor provides a Ribbon interface similar to Microsoft PowerPoint. The Ribbon UI is organized into tabs and groups, allowing users to open, export, and print presentations, inspect the current selection, start a slide show, and switch between different views.

The ribbon is available when the `ToolbarService` is provided and `enableToolbar` is `true`. By default, `enableToolbar` is `true` and `ribbonLayout` is `Simplified`.

N> Inject the `EditorService` module to enable the editing-related ribbon items.

![Ribbon](../images/Ribbon.png)

## Enable the ribbon

To enable the ribbon, provide `ToolbarService` and add the dependent component styles from the **../node_modules/@syncfusion** package folder. Add the style references in [src/styles.css] using the following code.

```
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/pptxeditor/index.css";
```

The following code shows how to enable the ribbon in the PPTX Editor.

{% tabs %}
{% highlight html tabtitle="app.html" %}
<ejs-pptxeditor #pptxeditor id="pptx-editor" [enableToolbar]="true"></ejs-pptxeditor>
{% endhighlight %}
{% highlight ts tabtitle="app.ts" %}
import { Component, ViewEncapsulation } from '@angular/core';
import { PptxEditorModule, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent {
}
{% endhighlight %}
{% endtabs %}

## Ribbon layouts

The PPTX Editor provides two ribbon layouts:

* **Classic** - A traditional Office-like ribbon with group headers and a larger command layout.
* **Simplified** - A compact ribbon. This is the default.

The following code shows how to configure the Classic ribbon layout.

{% tabs %}
{% highlight html tabtitle="app.html" %}
<ejs-pptxeditor #pptxeditor id="pptx-editor" [enableToolbar]="true" ribbonLayout="Classic"></ejs-pptxeditor>
{% endhighlight %}
{% highlight ts tabtitle="app.ts" %}
import { Component, ViewEncapsulation } from '@angular/core';
import { PptxEditorModule, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent {
}
{% endhighlight %}
{% endtabs %}

You can also switch the layout after the component is created:

```
this.pptxEditor.ribbonLayout = 'Simplified';
this.pptxEditor.dataBind();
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
import { RibbonTabId } from '@syncfusion/ej2-angular-pptxeditor';

// Show the View tab.
this.pptxEditor.showRibbonTab(RibbonTabId.View);

// Hide the View tab.
this.pptxEditor.hideRibbonTab(RibbonTabId.View);

// Hide a custom tab by its id.
this.pptxEditor.hideRibbonTab('custom_tab');
```

`disableRibbonTab` keeps the tab header visible but not selectable. `enableRibbonTab` makes it selectable again.

```
this.pptxEditor.disableRibbonTab(RibbonTabId.SlideShow);
this.pptxEditor.enableRibbonTab(RibbonTabId.SlideShow);
```

### Add a tab

`addRibbonTab` inserts a `RibbonTabInfo` tab. Pass an existing tab ID as the second argument to insert the new tab before that tab. Omit the second argument to append the tab. Invoke the method from a button click handler or any custom action after the PPTX Editor instance is available.

{% tabs %}
{% highlight html tabtitle="app.html" %}
<ejs-pptxeditor #pptxeditor id="pptx-editor" [enableToolbar]="true"></ejs-pptxeditor>
{% endhighlight %}
{% highlight ts tabtitle="app.ts" %}
import { AfterViewInit, Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { PptxEditorComponent, PptxEditorModule, RibbonTabId, RibbonTabInfo, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent implements AfterViewInit {
    @ViewChild('pptxeditor')
    public pptxEditor: PptxEditorComponent;

    public ngAfterViewInit(): void {
        setTimeout(() => {
            const ribbonTab: RibbonTabInfo = {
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
                                clicked: (): void => {
                                    // Call your custom code here
                                }
                            }
                        ]
                    }
                ]
            };
            // Add the tab at the end of the ribbon.
            this.pptxEditor.addRibbonTab(ribbonTab);

            // Add the tab before the View tab.
            // this.pptxEditor.addRibbonTab(ribbonTab, RibbonTabId.View);
        }, 100);
    }
}
{% endhighlight %}
{% endtabs %}

Set `visible` to `false` on the tab to add it hidden. Call `showRibbonTab` with the same `id` to show it later.

## Group customization

You can customize ribbon groups by showing, hiding, enabling, disabling, or adding groups within a tab.

### Show or hide a group

The PPTX Editor provides the `showRibbonGroup` and `hideRibbonGroup` APIs to show or hide existing ribbon groups within a tab using the group ID.

The following code example demonstrates how to show or hide a built-in or custom ribbon group:

```
import { RibbonGroupId } from '@syncfusion/ej2-angular-pptxeditor';

// Show the Home Font group.
this.pptxEditor.showRibbonGroup(RibbonGroupId.Font);

// Hide the Home Font group.
this.pptxEditor.hideRibbonGroup(RibbonGroupId.Font);

// Hide a custom group by its id.
this.pptxEditor.hideRibbonGroup('custom_group');
```

`disableRibbonGroup` and `enableRibbonGroup` leave the group visible and change whether its commands can be used.

```
this.pptxEditor.disableRibbonGroup(RibbonGroupId.Clipboard);
this.pptxEditor.enableRibbonGroup(RibbonGroupId.Clipboard);
```

### Add a group

The PPTX Editor provides the `addRibbonGroup` API to add a custom ribbon group to a tab. Specify an existing group ID as the third argument to insert the group before it. If not provided, the group is appended to the end of the tab.

{% tabs %}
{% highlight html tabtitle="app.html" %}
<ejs-pptxeditor #pptxeditor id="pptx-editor" [enableToolbar]="true"></ejs-pptxeditor>
{% endhighlight %}
{% highlight ts tabtitle="app.ts" %}
import { AfterViewInit, Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { PptxEditorComponent, PptxEditorModule, RibbonGroupId, RibbonGroupInfo, RibbonTabId, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent implements AfterViewInit {
    @ViewChild('pptxeditor')
    public pptxEditor: PptxEditorComponent;

    public ngAfterViewInit(): void {
        setTimeout(() => {
            const ribbonGroup: RibbonGroupInfo = {
                id: 'custom_group',
                header: 'Custom Group',
                items: [
                    {
                        id: 'custom_about',
                        text: 'About',
                        iconCss: 'e-icons e-circle-info',
                        clicked: (): void => {
                            // Call your custom code here
                        }
                    }
                ]
            };
            // Add the group at the end of the Home tab.
            this.pptxEditor.addRibbonGroup(RibbonTabId.Home, ribbonGroup);

            // Add the group before the Font group.
            // this.pptxEditor.addRibbonGroup(RibbonTabId.Home, ribbonGroup, RibbonGroupId.Font);
        }, 100);
    }
}
{% endhighlight %}
{% endtabs %}

## Item customization

You can customize individual ribbon items by showing, hiding, enabling, disabling, or adding them. Use `RibbonItemId` for built-in commands or the `id` assigned to a custom item.

### Show or hide an item

The PPTX Editor provides the `showRibbonItem` and `hideRibbonItem` APIs to show or hide existing ribbon items. You can specify either a built-in RibbonItemId or the id of a custom ribbon item.

The following code example demonstrates how to show or hide a ribbon item:

```
import { RibbonItemId } from '@syncfusion/ej2-angular-pptxeditor';

// Show Copy.
this.pptxEditor.showRibbonItem(RibbonItemId.Copy);

// Hide Copy on the Home tab.
this.pptxEditor.hideRibbonItem(RibbonItemId.Copy);

// Hide a custom item by its id.
this.pptxEditor.hideRibbonItem('custom_item');
```

### Enable or disable an item

```
import { RibbonItemId } from '@syncfusion/ej2-angular-pptxeditor';

// Enable Copy.
this.pptxEditor.enableRibbonItem(RibbonItemId.Copy);

// Disable Copy.
this.pptxEditor.disableRibbonItem(RibbonItemId.Copy);

// Disable a custom item by its id.
this.pptxEditor.disableRibbonItem('custom_item');
```

Disabling a ribbon item does not change the matching editor property. `disableRibbonItem(RibbonItemId.Download)` disables the Export menu item. Setting `enableDownload` to `false` is the editor-level gate, and the editor reapplies it to Export when that property changes.

### Add an item

The PPTX Editor provides the `addRibbonItem` API, which allows you to add a custom ribbon item to a group using a `RibbonItemInfo` configuration. You can specify an existing item ID as the third argument to insert the new item before that item. If the third argument is not provided, the item is added to the end of the group. The new item is added to the group's first collection.

{% tabs %}
{% highlight html tabtitle="app.html" %}
<ejs-pptxeditor #pptxeditor id="pptx-editor" [enableToolbar]="true"></ejs-pptxeditor>
{% endhighlight %}
{% highlight ts tabtitle="app.ts" %}
import { AfterViewInit, Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { PptxEditorComponent, PptxEditorModule, RibbonGroupId, RibbonItemId, RibbonItemInfo, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent implements AfterViewInit {
    @ViewChild('pptxeditor')
    public pptxEditor: PptxEditorComponent;

    public ngAfterViewInit(): void {
        setTimeout(() => {
            const ribbonItem: RibbonItemInfo = {
                id: 'custom_item',
                text: 'About',
                iconCss: 'e-icons e-circle-info',
                tooltip: 'About this editor',
                clicked: (): void => {
                    // Call your custom code here
                }
            };
            // Add the item at the end of the Home Clipboard group.
            this.pptxEditor.addRibbonItem(RibbonGroupId.Clipboard, ribbonItem);

            // Add the item before Copy.
            // this.pptxEditor.addRibbonItem(RibbonGroupId.Clipboard, ribbonItem, RibbonItemId.Copy);
        }, 100);
    }
}
{% endhighlight %}
{% endtabs %}

Custom items added with this method are buttons. The built-in ribbon uses combo boxes and drop-downs for font and zoom, but those item types are not part of `RibbonItemInfo`.

## Enable or disable the ribbon

The ribbon is rendered only when `ToolbarService` is provided and `enableToolbar` is `true`. Set `enableToolbar` to `false` and call `dataBind()` to remove it. Set it back to `true` to show it again.

{% tabs %}
{% highlight html tabtitle="app.html" %}
<button (click)="disableRibbon()">Disable ribbon</button>
<button (click)="enableRibbon()">Enable ribbon</button>
<ejs-pptxeditor #pptxeditor id="pptx-editor" [enableToolbar]="true"></ejs-pptxeditor>
{% endhighlight %}
{% highlight ts tabtitle="app.ts" %}
import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { PptxEditorComponent, PptxEditorModule, ToolbarService } from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    encapsulation: ViewEncapsulation.None,
    providers: [ToolbarService],
    standalone: true,
    imports: [PptxEditorModule]
})
export class AppComponent {
    @ViewChild('pptxeditor')
    public pptxEditor: PptxEditorComponent;

    public disableRibbon(): void {
        this.pptxEditor.enableToolbar = false;
        this.pptxEditor.dataBind();
    }

    public enableRibbon(): void {
        this.pptxEditor.enableToolbar = true;
        this.pptxEditor.dataBind();
    }
}
{% endhighlight %}
{% endtabs %}

While `enableToolbar` is `false`, the ribbon customization methods do nothing. Call them again after the ribbon is enabled.
