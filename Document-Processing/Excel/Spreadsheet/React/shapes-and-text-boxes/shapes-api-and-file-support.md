---
layout: post
title: Shapes API and File Support in React Spreadsheet | Syncfusion
description: Learn about the shape model, sheet shapes collection, JSON support, and Excel open and save support for shapes in the Syncfusion React Spreadsheet component.
control: Spreadsheet
platform: document-processing
documentation: ug
---

# Shapes API and File Support in React Spreadsheet

## ShapeModel

The following properties of the `ShapeModel` control a Shape:

| Property | Description |
|---|---|
| `id` | The unique identifier of the Shape. |
| `type` | The Shape type, such as `Rectangle` or `Text Box`. Use the names in the gallery. |
| `address` | The cell address at which the Shape is placed. |
| `width`, `height` | The size of the Shape in pixels. |
| `text` | The plain text of the Shape. |
| `isTextBox` | Set to `true` for a Text Box. |
| `rotation` | The rotation angle in degrees. Positive values rotate the Shape clockwise. Rotation is available only through the model. The Spreadsheet has no UI option to rotate a Shape. |
| `style` | The visual style. See [ShapeStyleModel](#shapestylemodel). |
| `richText` | The rich text formatting of the Shape text. |

```ts
interface ShapeModel {
    id: string;
    type: string;
    address?: string;
    width: number;
    height: number;
    text?: string;
    isTextBox?: boolean;
    rotation?: number;
    style?: ShapeStyleModel;
    richText?: RichTextModel[];
}
```

### ShapeStyleModel

The `style` object (`ShapeStyleModel`) contains these properties:

| Property | Description |
|---|---|
| `fillColor` | The fill color of the Shape. |
| `outline` | The outline in the format `<width>px <style> <color>`, for example `2px dashed #000000`. |
| `color` | The text color. |
| `fontFamily` | The font family of the text. |
| `fontSize` | The font size of the text, for example `11pt`. |
| `fontWeight` | `normal` or `bold`. |
| `fontStyle` | `normal` or `italic`. |
| `textDecoration` | `none`, `underline`, `line-through`, or `underline line-through`. |

## Sheet Shapes Collection

### SheetModel.shapes

Shapes are stored in the `shapes` collection of each sheet, so they are part of the worksheet model. Set the collection to render Shapes when the sheet loads. For a Text Box, set `type` to `Text Box` and `isTextBox` to `true`.

```ts
// Sheet.shapes stores the Shapes of a worksheet.
shapes: ShapeModel[];

// Spreadsheet.allowShape enables or disables Shape support.
allowShape: boolean;
```

The following example adds a Rounded Rectangle and a Text Box to the first sheet.

Sample files: `shapes-cs1/app/app.jsx`, `shapes-cs1/app/app.tsx`.

### Methods

* [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape): Inserts one or more Shapes into the active sheet.
* [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape): Deletes a Shape by its `id`.

```ts
insertShape(shapes: ShapeModel[]): void;
deleteShape(id: string): void;
```

The following example inserts an Ellipse and deletes it with buttons.

Sample files: `shapes-cs2/app/app.jsx`, `shapes-cs2/app/app.tsx`.

> Changes made through these methods are not added to the Undo stack.

## JSON Support

The JSON that `saveAsJson` returns includes the Shapes of each sheet, and `openFromJson` restores them. Set `ignoreShape` to `true` in the options of `saveAsJson` or `openFromJson` to leave Shapes out of the JSON.

## Excel Open and Save Support

Shapes and Text Boxes are opened and saved with server-side processing. For more information, see [Open Excel files](../open-excel-files) and [Save Excel files](../save-excel-files).

* **Open**: Supported Excel shapes open as Shapes. Text Boxes open as Text Boxes and keep their Text Box behavior.
* **Save**: Shapes are saved as Excel shapes, and Text Boxes are saved as Excel text boxes.

### Supported Properties

The following settings are kept when a file is opened and saved:

* **Position**
* **Size**
* **Text**
* **Rich Text**: Bold, italic, underline, strikethrough, font family, font size, and font color
* **Fill**: Fill color
* **Outline**: Outline width, color, and dash style

### Import/Export Limitations

* A dash-dot outline opens as a dashed outline.
* An outline with a dash style other than dashed or dotted is saved as a solid line.
* Excel shapes that cannot be converted are skipped when the file is opened or saved.

## See Also
* [Insert Shapes and Text Boxes](./insert-shapes-and-text-boxes)
* [Format Shapes and Text](./format-shapes-and-text)
* [Manage Shapes](./manage-shapes)
* [Open Excel files](../open-excel-files)
* [Save Excel files](../save-excel-files)
