---
layout: post
title: Section Format in Angular DOCX Editor | Syncfusion
description: The section format feature in Angular DOCX Editor enables users to customize page layout, margins, orientation, and section-specific settings.
platform: document-processing
control: Section format
documentation: ug
domainurl: ##DomainURL##
appliesto: DOCX Editor SDK, UI Component Suite
---

# Section Format in Angular DOCX Editor

[Angular DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/angular-docx-editor) (Document Editor) supports various section formatting such as page size, page margins, and more.

## Page size

You can get or set the size of a section at the cursor position by using the following sample code.

```typescript
this.documentEditor.selection.sectionFormat.pageWidth = 500;
this.documentEditor.selection.sectionFormat.pageHeight = 600;
```

You can change the orientation of the page by swapping the values of page width and height respectively.

## Page margins

Left and right page margins define the gap between the document content from the left and right sides of the page respectively. Top and bottom page margins define the gap between the document content from the header and footer of the page respectively.

Refer to the following sample code.

```typescript
this.documentEditor.selection.sectionFormat.leftMargin = 10;
this.documentEditor.selection.sectionFormat.rightMargin = 10;
this.documentEditor.selection.sectionFormat.bottomMargin = 10;
this.documentEditor.selection.sectionFormat.topMargin = 10;
```

N> The maximum value of margin is 1584, as per Microsoft Word application, and you can set any value less than or equal to 1584 to this property. If you set any value greater than 1584, then the Syncfusion DOCX Editor will automatically reset it to 1584.

## Header distance

You can define the distance of header content from the top of the page by using the following sample code.

```typescript
this.documentEditor.selection.sectionFormat.headerDistance = 72;
```

## Footer distance

You can define the distance of footer content from the bottom of the page by using the following sample code.

```typescript
this.documentEditor.selection.sectionFormat.footerDistance = 72;
```

## Columns

You can define the number of columns, column width, and space between columns for the pages in a section.

The following code example illustrates how to define the two column layout for the pages in a section.

```typescript
let column: SelectionColumnFormat = new SelectionColumnFormat(this.container.documentEditor.selection);
column.width = 216;
column.space = 36;
this.container.documentEditor.selection.sectionFormat.columns = [column, column];
this.container.documentEditor.selection.sectionFormat.lineBetweenColumns = true;
```

### Online Demo

Explore how to format Word documents with multiple columns using the Angular DOCX Editor in this live demo [here](https://document.syncfusion.com/demos/docx-editor/angular/#/tailwind3/document-editor/multiple-columns).

## Breaks

You can insert a column break.

The following code indicates that the text following the column break will begin in the next column.

```typescript
this.container.documentEditor.editor.insertColumnBreak();
```

You can insert a page break to move the content following the cursor to the next page.

```typescript
this.container.documentEditor.editor.insertPageBreak();
```

You can insert a next-page section break to start the new section on the next page.

The following code example illustrates how to insert a next-page section break.

```typescript
this.container.documentEditor.editor.insertSectionBreak(SectionBreakType.NewPage);
```

You can insert a continuous section break to start the new section on the same page.

The following code example illustrates how to insert a continuous section break.

```typescript
this.container.documentEditor.editor.insertSectionBreak(SectionBreakType.Continuous);
```

## Online Demo

Explore how to apply section formatting in Word documents using the Angular DOCX Editor in this live demo [here](https://document.syncfusion.com/demos/docx-editor/angular/#/tailwind3/document-editor/section-formatting).

## See Also

* [Page setup dialog](./dialog#page-setup-dialog)
* [Set the default format in document editor](./how-to/set-default-format-in-document-editor)
* [Insert page number and navigate to specific page](./how-to/insert-page-number-and-navigate-to-page)
