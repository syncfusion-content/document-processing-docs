---
layout: post
title: Protect Sheet in React Spreadsheet | Syncfusion
description: Learn about sheet protection in the Syncfusion React Spreadsheet component, including protecting worksheets and restricting edits.
control: Protect sheet 
platform: document-processing
documentation: ug
---

# Protect Sheet in React Spreadsheet

Sheet protection allows you to prevent users from modifying data in the Spreadsheet.  
When a sheet is protected, editing actions such as typing, formatting, or deleting content are restricted, ensuring that important data remains secure.

You can enable protection by using the [`protectSheet`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#protectsheet) method.  
This locks the sheet and restricts user actions based on the protection settings you configure.

## Sheet Protection

### Protect Sheet

Protect sheet feature helps you to prevent the unknown users from accidentally changing, editing, moving, or deleting data in a spreadsheet. And you can also protect the sheet with password. You can use the [`isProtected`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#isprotected) property to enable or disable the Protecting functionality.

> * The default value for `isProtected` property is `false`.

By default in protected sheet, selecting, formatting, inserting, deleting functionalities are disabled. To enable some of the above said functionalities
the `protectSettings` options are used in a protected spreadsheet.

The available `protectSettings` options in spreadsheet are,

| Options | Uses |
|-----|------|
| `Select Cells` | Used to perform Cell Selection. |
| `Format Cells` | Used to perform Cell formatting. |
| `Format Rows` | Used to perform Row formatting. |
| `Format Columns` | Used to perform Column formatting. |
| `Insert Link` | Used to perform Hyperlink Insertions. |

> * The default value for all `protectSettings` options are `false`.

By default, the `Protect Sheet` module is injected internally into the Spreadsheet to perform sheet protection function.

**User Interface**:

In the active Spreadsheet, the sheet protection can be done by any of the following ways:

* Select the Protect Sheet item in the Ribbon toolbar under the Data Tab, and then select your desired options.
* Right-click the sheet tab, select the Protect Sheet item in the context menu, and then select your desired options.
* Use the [`protectSheet`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#protectsheet) method programmatically.

The following example shows `Protect Sheet` functionality in the Spreadsheet control.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/protect-sheet-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/protect-sheet-cs1/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/protect-sheet-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/protect-sheet-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "/document-processing/code-snippet/spreadsheet/react/protect-sheet-cs1" %}

### Unprotect Sheet

The **Unprotect Sheet** feature restores all functionalities that were disabled in a protected spreadsheet. Once a sheet is unprotected, users can edit, format, insert, delete, and move data without restrictions.

**User Interface**:

In the active Spreadsheet, the sheet Unprotection can be done by any of the following ways:

* Select the `Unprotect Sheet` item in the Ribbon toolbar under the Data Tab.
* Right-click the sheet tab, select the `Unprotect Sheet` item in the context menu.
* Use the [`unprotectSheet`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#unprotectsheet) method programmatically.

### Unlock the particular cells in the protected sheet

In protected spreadsheet, to make some particular cell or range of cells are editable, you can use [`lockCells`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#lockcells) method, with the parameter `range` and `isLocked` property as false.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/unlock-cells-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/unlock-cells-cs1/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/unlock-cells-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/unlock-cells-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "/document-processing/code-snippet/spreadsheet/react/unlock-cells-cs1" %}

## Read-only

The read-only feature allows you to restrict editing for specific rows, columns, or cell ranges without protecting the entire worksheet. This provides flexibility to safeguard important data while still allowing users to interact with other parts of the sheet as needed.

### Make Cells Read-only Without Protecting the Worksheet

Previously, you could make cells read-only by protecting the entire sheet using the [protectSheet](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#protectsheet) method or through the UI option. Meanwhile, to make a specific range of cells editable within a protected sheet, you needed to use the [lockCells](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#lockcells) method, passing the `range` parameter and setting the `isLocked` property to **false**. 

Now, you can make an entire row, an entire column, or a specific range of cells read-only using the [setRangeReadOnly](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#setrangereadonly) method without protecting the entire sheet. This method accepts three parameters, as detailed in the following table:

| Parameter | Description |
|-----|------|
| `readOnly` | Specifies whether an entire row, an entire column, or a specific range of cells should be set as read-only (**true**) or editable (**false**). |.
| `range` | Specifies the particular range of cells to be set as read-only. |
| `sheetIndex` | Specifies the index of the sheet. |

You can make an entire row, an entire column, or a specific range of cells read-only by passing the range as shown in the code snippet below:

```ts
// To set read-only for single cell.
spreadsheet.setRangeReadOnly(true, 'A2', 0);
// To set read-only for range of cells.
spreadsheet.setRangeReadOnly(true, 'A2:B5', 0);
// To set read-only for entire row.
spreadsheet.setRangeReadOnly(true, '3:3', 0);
// To set read-only for entire column.
spreadsheet.setRangeReadOnly(true, 'A:A', 0);
```

You can make the cells read-only in the cell data binding by setting the `isReadOnly` property to **true** for the respective rows, columns, and cells. Please refer to the code snippet below to see how to set cells to read-only in the cell data binding:

```ts
<SpreadsheetComponent>
    <SheetsDirective>
        <SheetDirective>
            <RowsDirective>
            {/* To set read-only for entire row. */}
                <RowDirective index={3} isReadOnly={true}></RowDirective>
                <RowDirective index={4}>
                    <CellsDirective>
                    {/* To set read-only for the cell. */}
                        <CellDirective index={4} isReadOnly={true}></CellDirective>
                    </CellsDirective>
                </RowDirective>
            </RowsDirective>
            <ColumnsDirective>
            {/* To set read-only for entire column. */}
                <ColumnDirective isReadOnly={true}></ColumnDirective>
            </ColumnsDirective>
        </SheetDirective>
    </SheetsDirective>
</SpreadsheetComponent>
```

The following example demonstrates how to make rows, columns, and cells read-only without protecting the sheet:

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/readonly-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/readonly-cs1/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/readonly-cs1/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/readonly-cs1/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/readonly-cs1" %}

### Make a Workbook or Sheet Read-only

Use `isReadOnly` on `SpreadsheetComponent` to block user edits across the workbook, or on a `SheetDirective` to block user edits on that sheet. Both properties default to `false`. Users can still view data, scroll, and switch between visible sheets.

- **At initialization:** Set `isReadOnly={true}` on `SpreadsheetComponent` for the entire workbook or on individual `SheetDirective` elements for specific sheets.
- **At runtime:** Bind `SpreadsheetComponent`'s `isReadOnly` prop to React state and update that state to toggle workbook read-only mode. To change a sheet at runtime through a Spreadsheet instance, set `spreadsheet.sheets[sheetIndex].isReadOnly` and call `spreadsheet.dataBind()`.

Workbook read-only mode takes precedence: when the workbook is read-only, users cannot edit any sheet, even one with `isReadOnly` set to `false`. Turning off workbook read-only mode does not clear sheet or range settings. A read-only sheet stays read-only, and other sheets remain subject to their own range and protection settings.

### Choose the Right Editing Restriction

| Feature | When to use it |
|---|---|
| Workbook or sheet `isReadOnly` | Prevent user edits across all sheets or on a specific sheet while still allowing viewing and navigation. |
| [Range read-only](#make-cells-read-only-without-protecting-the-worksheet) | Prevent edits to specific cells, rows, or columns without making the entire sheet read-only. |
| [Sheet Protection](#sheet-protection) | Protect locked cells, leave unlocked cells editable, and configure which actions users can perform on the protected sheet. |
| [Workbook Protection](#workbook-protection) | Protect the workbook structure by restricting actions such as inserting, deleting, renaming, or hiding sheets. It does not by itself make cells read-only. |

### Sample 1: Configure Workbook and Sheet Read-only Mode

The workbook starts with read-only mode turned off. Try editing a cell on each sheet: **Reference** is read-only, while **Input** is editable. Select **Make workbook read-only** to block edits on both sheets. Clear the checkbox to make **Input** editable again while **Reference** remains read-only.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/readonly-configuration-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/readonly-configuration-cs1/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/readonly-configuration-cs1" %}

![Workbook read-only checkbox above the Reference and Input sheet tabs](./images/readonly-configuration.png)

### Sample 2: Allow Specific Actions in a Read-only Workbook

The workbook starts with `isReadOnly={true}`. In `created`, after the initial ribbon setup disables **Sort & Filter**, call `enableToolbarItems('Home', [spreadsheetId + '_sorting'], true)`. The public method marks the item as manually enabled, so later read-only ribbon updates, including active-cell changes, leave it enabled. In `contextMenuBeforeOpen`, check whether the menu contains the sheet-tab **Insert** item before enabling it by ID. This leaves the row and column menus unchanged.

Enabling a command in the UI does not override read-only checks. In `actionBegin`, set the top-level `skipReadOnly` flag only for `filter`, `beforeSort`, or `insert` when `args.args.eventArgs.modelType` is `Sheet`. The flag skips the read-only check for that action; it does not change workbook, sheet, or cell read-only settings, and other guards and cancellation still apply.

1. On **Inventory**, start at **A1** and choose **Home > Sort & Filter > Filter**. Filter arrows appear in the header row.
2. Select **A2**, then choose **Home > Sort & Filter > Ascending**. The command stays available after the selection changes, and the rows sort by **Item**.
3. Right-click the **Inventory** sheet tab and choose **Insert**. A new sheet appears. Try editing a cell on either sheet to confirm that ordinary edits are still blocked.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/readonly-customization-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/readonly-customization-cs1/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/readonly-customization-cs1" %}

![Filtering and sorting the Inventory table and inserting a sheet while the workbook stays read-only](./images/readonly-customization.gif)

## Workbook Protection

### Protect Workbook

Protect workbook feature helps you to protect the workbook so that users cannot insert, delete, rename, hide the sheets in the spreadsheet. You can use the [`password`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#password) property to protect workbook with password. You can use the [`isProtected`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#isprotected) property to protect or unprotect the workbook without the password.

> The default value for `isProtected` property is `false`.

**User Interface**:

In the active Spreadsheet, you can protect the worksheet by selecting the Data tab in the Ribbon toolbar and choosing the `Protect Workbook` item. Then, enter the password and confirm it and click on OK.

The following example shows `Protect Workbook` by using the [`isProtected`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#isprotected) property in the Spreadsheet control.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/local-data-binding-cs3/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/local-data-binding-cs3/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/local-data-binding-cs3/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/local-data-binding-cs3/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "/document-processing/code-snippet/spreadsheet/react/local-data-binding-cs3" %}

The following example shows `Protect Workbook` by using the [`password`](https://ej2.syncfusion.com/react/documentation/api/spreadsheet#password) property in the Spreadsheet control. To unprotect the workbook, click the unprotect workbook button in the data tab and provide the password as syncfusion in the dialog box.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/local-data-binding-cs4/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/local-data-binding-cs4/app/app.tsx %}
{% endhighlight %}
{% highlight js tabtitle="datasource.jsx" %}
{% include code-snippet/spreadsheet/react/local-data-binding-cs4/app/datasource.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="datasource.tsx" %}
{% include code-snippet/spreadsheet/react/local-data-binding-cs4/app/datasource.tsx %}
{% endhighlight %}
{% endtabs %}

 {% previewsample "/document-processing/code-snippet/spreadsheet/react/local-data-binding-cs4" %}

### Unprotect Workbook

The **Unprotect Workbook** feature restores full access to workbook-level operations such as inserting, deleting, renaming, moving, copying, hiding and unhiding sheets that were restricted when the workbook was protected.

**User Interface**:

In the active Spreadsheet, the workbook can be unprotected in any of the following ways:

* Select the `Unprotect Workbook` item in the Ribbon toolbar under the Data Tab and provide the valid password in the dialog box.

## Note

You can refer to our [React Spreadsheet Editor](https://www.syncfusion.com/spreadsheet-editor-sdk/react-spreadsheet-editor) feature tour page for its groundbreaking feature representations.

## See Also

* [Hyperlink](./link)