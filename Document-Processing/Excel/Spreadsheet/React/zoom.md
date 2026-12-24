---
layout: post
title: Zoom In and Zoom Out in React Spreadsheet | Syncfusion
description: Learn how to zoom in and zoom out in the Syncfusion React Spreadsheet using the sheet tab controls, Zoom dialog, ribbon commands, and zoom method.
control: Zoom
platform: document-processing
documentation: ug
---

# Zoom In and Zoom Out in React Spreadsheet

Zoom changes the magnification of the worksheet without changing the cell values, formulas, or formatting. You can enlarge a worksheet to read its content more easily, or reduce it to see more rows and columns at once.

The zoom range is **25% to 400%**. Each sheet stores its own zoom level, so changing the zoom of one sheet does not change the zoom level of the other sheets in the workbook.

Use the [`allowZoom`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowzoom) property to enable or disable zooming. When it is `false` at load time, the zoom controls are not added to the sheet tab or the ribbon, and the [`zoom`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#zoom) method does not apply a zoom level.

If you change `allowZoom` at run time, the ribbon **Zoom**, **Zoom to 100%**, and **Zoom to Selection** commands are enabled or disabled. The sheet tab zoom controls are not updated, so set `allowZoom` before the Spreadsheet renders when you need to hide them.

> The default value for `allowZoom` property is `true`.

## Zoom In

Zoom In increases the magnification of the active sheet. You can zoom in by using the **Zoom In** button on the sheet tab or by using a Zoom command from the ribbon.

* **Sheet tab**: Select the **Zoom In** (**+**) button in the sheet tab panel at the bottom of the Spreadsheet. Each click moves the zoom level up to the next multiple of 10%, up to the maximum of 400%.
* **Ribbon**: Select **View > Zoom to Selection** to fit the selected range in the worksheet area, or select **View > Zoom** to open the Zoom dialog and choose a magnification.

## Zoom Out

Zoom Out decreases the magnification of the active sheet. You can zoom out by using the **Zoom Out** button on the sheet tab or by using a Zoom command from the ribbon.

* **Sheet tab**: Select the **Zoom Out** (**−**) button in the sheet tab panel at the bottom of the Spreadsheet. Each click moves the zoom level down to the previous multiple of 10%, down to the minimum of 25%.
* **Ribbon**: Select **View > Zoom to 100%** to return to the normal magnification, or select **View > Zoom** to open the Zoom dialog and choose a magnification.

The current zoom level is shown as a percentage on the sheet tab. Select that percentage to open the Zoom dialog.

## Zoom controls on the sheet tab

The sheet tab contains the following zoom controls:

| Control | Description |
| --- | --- |
| **Zoom Out** | Decreases the zoom level to the previous multiple of 10%. |
| **Zoom slider** | Sets the zoom level to any whole-number percentage from 25% to 400%. |
| **Zoom In** | Increases the zoom level to the next multiple of 10%. |
| **Zoom percentage** | Shows the current zoom level. Select it to open the Zoom dialog. |

When the sheet tab panel is narrower than 600 pixels, the **Zoom In** and **Zoom Out** buttons and the zoom slider are hidden. The zoom percentage remains available. On mobile devices, the buttons and slider are hidden. You can still open the Zoom dialog by selecting the zoom percentage.

## Zoom dialog

The Zoom dialog provides preset magnification options and a custom option. You can open it in either of the following ways:

* Select the current zoom percentage on the sheet tab.
* Select **View > Zoom** in the ribbon.

The dialog contains these options:

* **200%**
* **100%**
* **75%**
* **50%**
* **25%**
* **Fit selection**
* **Custom**

Select **Fit selection** to calculate the zoom level that fits the selected cells in the worksheet area. Select **Custom** and enter a magnification from 25 to 400. The custom field also accepts values from 0.25 to 4, where 1 means 100%.

The Zoom dialog is modal and supports right-to-left layouts. You can cancel it before it opens by handling the [`dialogBeforeOpen`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#dialogbeforeopen) event and checking for the `dialogName` value `ZoomDialog`.

## Zoom to Selection

**Zoom to Selection** calculates the zoom level that fits the selected range into the visible worksheet area. The calculation accounts for the range size, frozen rows and columns, row and column headers, and scrollbars. The result is rounded down to a whole percentage and limited to the 25%–400% range. After zooming, the Spreadsheet scrolls the selection into view.

You can use **Zoom to Selection** in either of the following ways:

* Select **View > Zoom to Selection** in the ribbon.
* Open the Zoom dialog and select **Fit selection**.

## Set zoom for a sheet

Use the [`zoomFactor`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/sheetmodel#zoomfactor) property of a sheet to set its initial zoom level. The value is a decimal where `1` is 100%, `0.5` is 50%, and `2` is 200%. The default value is `1`.

The following example sets the first sheet to 75% when the Spreadsheet loads.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/zoom-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/zoom-cs1/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/zoom-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/zoom-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "/document-processing/code-snippet/spreadsheet/react/zoom-cs1" %}

## Apply zoom programmatically

Use the [`zoom`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#zoom) method to change the zoom level from code.

`zoom(zoomFactor?: number, sheet?: string | number)`

* `zoomFactor` is the zoom level to apply. Use a value from `0.25` to `4`, where `1` is 100%. If omitted, the method resets the zoom level to `1` (100%).
* `sheet` is the sheet name or zero-based sheet index. If omitted, the method applies the zoom level to the active sheet.

The following example applies 150% zoom to the active sheet, 50% zoom to the sheet named **Sheet2**, and 200% zoom to the sheet at index 0.

```tsx
spreadsheetRef.current?.zoom(1.5);
spreadsheetRef.current?.zoom(0.5, 'Sheet2');
spreadsheetRef.current?.zoom(2, 0);
```

> The `zoom` method does not clamp values to the supported range. Use values from `0.25` to `4` to keep the zoom level within 25% to 400%. A value greater than `4` is treated as a percentage and divided by 100; for example, `150` becomes `1.5`.

## Zoom actions and undo/redo

Zoom changes made through the sheet tab controls, Zoom dialog, or ribbon commands are recorded as actions. You can reverse them with **Undo** and restore them with **Redo**, just like other Spreadsheet actions.

The action-based zoom operation raises the [`actionBegin`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#actionbegin) and [`actionComplete`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#actioncomplete) events. The event arguments contain `action` as `zoom`, the `sheetId`, the `oldValue` before the zoom change, and the `newValue` after the zoom change. To prevent a zoom action, set `args.eventArgs.cancel` to **true** in the `actionBegin` event.

The programmatic `zoom` method applies the zoom level directly and is not added to the undo/redo stack.

## Limitations

* The zoom range is 25% to 400%. The `zoom` method does not enforce this range.
* Zoom is stored per sheet and is not included in the Excel file. Saving and reopening a workbook does not restore the zoom level.
* Zoom does not change the worksheet data, formulas, or print layout.
* There is no Zoom-specific keyboard shortcut.

## Note

You can refer to our [React Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor) feature tour page to see Spreadsheet features in use.

## See Also

* [Scrolling and Virtualization](./scrolling-and-virtualization)
* [Freeze Panes](./rows-and-columns/freeze-pane)
* [Undo and Redo](./undo-redo)
* [Mobile Responsiveness](./mobile-responsiveness)