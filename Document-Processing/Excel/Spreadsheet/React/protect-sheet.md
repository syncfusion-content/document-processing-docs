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

The read-only feature allows you to restrict editing for an entire workbook, an individual worksheet, or specific rows, columns, and cell ranges without protecting the sheet. This provides flexibility to safeguard important data while still allowing users to view, navigate, and interact with allowed parts of the spreadsheet.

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

### Make a Workbook Read-only

Setting `isReadOnly` to `true` on `SpreadsheetComponent` prevents users from editing cells, formatting content, or modifying structure across all worksheets in the workbook. Users can still view data, scroll, and switch between visible sheets. Relevant ribbon and context-menu commands are automatically disabled, and blocked edit attempts display a read-only alert. The `isReadOnly` property defaults to `false` and can be set at initialization or updated at runtime.

Workbook read-only mode takes precedence over sheet-level settings: when the workbook is read-only, users cannot edit any sheet, even one with `isReadOnly` set to `false`. Turning off workbook read-only mode leaves individual sheet, range, and protection settings in effect.

### Make a Sheet Read-only

Setting `isReadOnly` to `true` on a `SheetDirective` prevents users from editing cells, formatting content, or modifying that worksheet while keeping other sheets editable. Like workbook read-only mode, it disables relevant ribbon and context-menu commands for that sheet and shows a read-only alert on blocked edit attempts, while still allowing viewing and navigation. The sheet-level `isReadOnly` property also defaults to `false` and applies only when the workbook itself is editable.

### Choose the Right Editing Restriction

| Feature | When to use it |
|---|---|
| Workbook `isReadOnly` | Prevent user edits across all sheets while still allowing viewing and navigation. |
| Sheet `isReadOnly` | Prevent user edits on a specific sheet while keeping other sheets editable. |
| [Range read-only](#make-cells-read-only-without-protecting-the-worksheet) | Prevent edits to specific cells, rows, or columns without making the entire sheet read-only. |
| [Sheet Protection](#sheet-protection) | Protect locked cells, leave unlocked cells editable, and configure which actions users can perform on the protected sheet. |
| [Workbook Protection](#workbook-protection) | Protect the workbook structure by restricting actions such as inserting, deleting, renaming, or hiding sheets. It does not by itself make cells read-only. |

### Event Customization and UI Restrictions in Read-only Mode

When read-only mode is active, Spreadsheet automatically disables editing and formatting items in the ribbon and context menu, and blocks restricted actions during execution.

- **Ribbon restrictions:** Use `enableToolbarItems()` after the ribbon is initialized (for example, in `created`) to re-enable specific toolbar items by ID when needed.
- **Context menu restrictions:** Use `contextMenuBeforeOpen` with `enableContextMenuItems()` to re-enable specific context-menu items by ID when they appear in the opened menu.
- **Event customization:** Enabling a ribbon or context-menu item in the UI does not bypass read-only validation. In `actionBegin`, set the top-level `skipReadOnly` property to `true` for specific actions you want to allow. Setting `skipReadOnly` skips only the read-only check for that action without changing the workbook or sheet `isReadOnly` state, and other guards or cancellation still apply.

```ts
actionBegin={(event) => {
  const args = event;
  if (args.action === 'filter' || args.action === 'beforeSort') {
    args.skipReadOnly = true;
  }
}}
```

The following example sets `isReadOnly={true}` on the workbook, enables **Sort & Filter** and the **Zoom** commands on the ribbon and **Filter** and **Sort** in the context menu, and sets `skipReadOnly = true` in `actionBegin` for `filter`, `beforeSort`, and `zoom` while keeping ordinary cell edits blocked:

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
{% include code-snippet/spreadsheet/react/readonly-customization-cs1/app/app.jsx %}
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
{% include code-snippet/spreadsheet/react/readonly-customization-cs1/app/app.tsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/spreadsheet/react/readonly-customization-cs1" %}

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