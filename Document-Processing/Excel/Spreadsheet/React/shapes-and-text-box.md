---
layout: post
title: Shapes and Text Box in React Spreadsheet | Syncfusion
description: Learn how to insert, draw, edit, format, move, resize, import, and export shapes and text boxes in the Syncfusion React Spreadsheet.
platform: document-processing
control: Shapes
documentation: ug
---

# Shapes and Text Box in React Spreadsheet

**Shapes** let you place drawn objects on a worksheet. Use a Shape to add a callout, a label, a diagram element, or a decorative element next to your data. A **Text Box** is a Shape that holds text in a plain rectangle, which makes it useful for notes and labels.

Shapes float above the cells. They do not change cell values, and they stay at their position when you edit the data around them. You can insert a Shape from the ribbon, change its type and format, edit its text, and delete it. You can also insert, select, and delete Shapes in code.

<!-- TODO: Manually capture a worksheet with multiple supported Shapes, one Text Box, and one selected Shape showing its resize handles. Save as ./images/spreadsheet-shapes-and-text-box.png in the React Spreadsheet images folder. -->
![Shapes and a Text Box in React Spreadsheet](./images/spreadsheet-shapes-and-text-box.png)

## Insert a Shape

To insert a Shape from the ribbon:

1. Go to **Insert > Shapes**.
2. Select a Shape from the gallery. The pointer changes to a drawing cursor.
3. Click and drag on the worksheet to set the Shape's size. The Shape appears as a preview while you drag.
4. Release the mouse button. The Shape is placed on the worksheet, and the pointer returns to normal.

If you click without dragging, the Shape is inserted at the default size of 200 by 200 pixels.

A new Shape uses a solid blue fill (`#176481`) and a 2-pixel black outline. A new Text Box uses a white fill and a 1-pixel light gray outline (`#BCBCBC`).

<!-- TODO: Manually capture a GIF that shows Insert > Shapes, selecting a supported Shape such as Rounded Rectangle, clicking and dragging on the worksheet, releasing the mouse, and displaying the completed Shape. Save as ./images/spreadsheet-insert-shape.gif. -->
![Inserting a Shape in React Spreadsheet](./images/spreadsheet-insert-shape.gif)

### Supported Shape categories

The Shapes gallery groups the Shapes by category. Each name in the gallery is the value you use as the Shape `type`.

* **Rectangles**: Rectangle, Rounded Rectangle, Snip Single Corner Rectangle, Snip Same Side Corner Rectangle, Snip Diagonal Corner Rectangle, Snip And Round Single Corner Rectangle, Round Single Corner Rectangle, Round Same Side Corner Rectangle, Round Diagonal Corner Rectangle
* **Basic Shapes**: Text Box, Ellipse, Parallelogram, Trapezoid, Diamond, Pentagon, Hexagon, Heptagon, Octagon, Decagon, Dodecagon, Frame, Half Frame, Pie, Teardrop, Chord, Cross, Hollow Circle, Heart
* **Block Arrows**: Right Arrow, Left Arrow, Up Arrow, Down Arrow, Left Right Arrow, Up Down Arrow, Quad Arrow, Notched Right Arrow, Striped Right Arrow, Home Plate, Chevron, Callout Right Arrow, Callout Left Arrow, Callout Up Arrow, Callout Down Arrow
* **Equation Shapes**: Plus Equation, Minus Equation, Multiply Equation, Division Equation, Equal To Equation
* **Stars**: 4 Point Star, 5 Point Star, 6 Point Star, 7 Point Star, 8 Point Star, 10 Point Star, 12 Point Star, 16 Point Star, 24 Point Star, 32 Point Star

Only the Shapes in this gallery are supported. To hide the Shapes gallery, set the [allowShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#allowshape) property to `false`.

## Select, move, and resize a Shape

Click a Shape to select it. A selected Shape shows resize handles on its top, right, bottom, and left edges. Only one Shape is selected at a time.

* **Move**: Drag the selected Shape to a new position on the worksheet.
* **Resize**: Drag one of the edge handles. Drag the right or left handle to change the width, and the top or bottom handle to change the height.

<!-- TODO: Manually capture a GIF that shows selecting a Shape, dragging it to a new position, and then resizing it by dragging the right and bottom handles. Save as ./images/spreadsheet-move-resize-shape.gif. -->
![Moving and resizing a Shape in React Spreadsheet](./images/spreadsheet-move-resize-shape.gif)

## Shape Format tab

The **Shape Format** tab appears when you select a Shape. The tab is removed when you deselect the Shape. The tab contains the following controls:

* **Change Shape**: Changes the Shape type. See [Change a Shape type](#change-a-shape-type).
* **Shape Styles**: Applies a preset style to the Shape. See [Shape Styles](#shape-styles).
* **Shape Fill**: Sets the fill color of the Shape.
* **Shape Outline**: Sets the outline color of the Shape.
* **Shape Format**: Opens the **Format Shape** pane on the right side of the Spreadsheet.

The **Format Shape** pane has two tabs:

* **Shape Options**: Fill, Line, Width, and Dash Type settings for the Shape.
* **Text Options**: Text color, font size, font family, font style, and font weight for the Shape text.

<!-- TODO: Manually capture an image of a selected Shape with the Shape Format tab open. Show the Shape Styles, Shape Fill, and Shape Outline controls. Optionally open the Format Shape pane in the same image. Save as ./images/spreadsheet-shape-format-options.png. -->
![Shape Format options in React Spreadsheet](./images/spreadsheet-shape-format-options.png)

## Shape Styles

**Shape Styles** applies a preset fill, outline, and text color to the selected Shape. The gallery contains 21 presets in three rows:

* **Outline**: A white fill with a colored border. The text is dark.
* **Solid with Border**: A solid fill with a border. The text is white.
* **Without Border**: A solid fill with no border. The text is white.

Each row has seven color options: Neutral, Blue, Orange, Green, Cyan, Purple, and Lime. The first row of the style gallery appears as preview tiles in the Shape Styles control. Select a tile or open the dropdown to choose any style.

## Shape Fill and Shape Outline

Use **Shape Fill** to change the fill color of the selected Shape, and **Shape Outline** to change its outline color. Both controls open a color palette.

In the **Format Shape** pane, the **Shape Options** tab gives more control over the Shape's line:

* **Fill**: Select **No Fill** to remove the fill, or **Solid Fill** and then pick a color.
* **Line**: Select **No Line** to hide the outline, or **Solid Line** to show it. When you select **Solid Line**, the line width is set to 1 pixel.
* **Color**: The outline color.
* **Width**: The outline width in pixels, from 0 to 100. Set the value to 0 to hide the outline.
* **Dash Type**: Select **1px**, **2px**, or **3px** for a solid line of that width, or select **dashed** or **dotted**.

## Change a Shape type

To change the type of a selected Shape without losing its content:

1. Select the Shape.
2. In the **Shape Format** tab, select **Change Shape**.
3. Select the new Shape type from the gallery.

The Shape keeps its position, size, text, and style. The Text Box type is not listed in the **Change Shape** gallery, so you cannot change a Shape into a Text Box. A Text Box can be changed into another Shape type and keeps its Text Box behavior. See [Insert and edit a Text Box](#insert-and-edit-a-text-box).

<!-- TODO: Manually capture a GIF that shows a selected Shape that contains text, selecting Change Shape > Ellipse, and then displaying the Ellipse with the same text and fill color. Save as ./images/spreadsheet-change-shape.gif. -->
![Changing a Shape type in React Spreadsheet](./images/spreadsheet-change-shape.gif)

## Add and edit text in a Shape

To add text to a Shape:

1. Double-click the text area of the Shape. The text area is the central part of the Shape, and its size depends on the Shape type.
2. Type the text.
3. Press <kbd>Enter</kbd> to finish editing. Press <kbd>Shift</kbd> + <kbd>Enter</kbd> to add a line break.

To cancel your changes, press <kbd>Escape</kbd>. The text returns to its value before you started editing.

### Format Shape text

The Home tab text controls apply to the text of the selected Shape. When you edit the text, the controls apply to the selected text instead. The following controls are supported:

* Font family and font size
* Bold, italic, underline, and strikethrough
* Font color

The **Format Shape** pane has a **Text Options** tab with the following settings:

* **Text Fill**: The color of the Shape text.
* **Font Size**: The font size of the Shape text.
* **Font Family**: The font family of the Shape text.
* **Font Style**: **Normal** or **Italic**.
* **Font Weight**: **Normal** or **Bold**.

Rich text formatting is kept when you save and reopen the workbook. See [Open and save Shapes and Text Boxes](#open-and-save-shapes-and-text-boxes).

## Insert and edit a Text Box

A Text Box is a Shape of the **Text Box** type. It is listed under **Basic Shapes** in the **Shapes** gallery.

To insert a Text Box:

1. Go to **Insert > Shapes** and select **Text Box**.
2. Click and drag on the worksheet to set its size.
3. Click the Text Box to start editing its text. Type the text, and then press <kbd>Enter</kbd> or click outside the Text Box to finish.

A Text Box has a white fill and a 1-pixel light gray outline by default. You can format its text in the same way as the text of any other Shape.

A Text Box keeps its Text Box behavior when you change its geometry. For example, after you change a Text Box to a Hexagon with **Change Shape**, the Shape still works as a Text Box for text editing and saving.

<!-- TODO: Manually capture a GIF that shows Insert > Shapes > Text Box, drawing the Text Box, clicking it, typing text, applying bold and a font color to part of the text, and clicking outside to show the final selection handles. Save as ./images/spreadsheet-insert-text-box.gif. -->
![Inserting and editing a Text Box in React Spreadsheet](./images/spreadsheet-insert-text-box.gif)

## Delete a Shape or Text Box

To delete a Shape or Text Box:

* Select the Shape or Text Box, and then press <kbd>Delete</kbd>.
* Right-click the Shape or Text Box, and then select **Delete**.

The context menu of a Shape also contains **Cut**, **Copy**, **Edit Text**, and **Shape Format**. Use **Cut** or **Copy**, and then paste, to move or duplicate a Shape.

## Undo and Redo

Undo and Redo reverse the following Shape actions:

* Inserting and deleting a Shape or Text Box
* Moving and resizing a Shape
* Changing the Shape type
* Applying a Shape style
* Changing the Shape fill and outline
* Editing Shape text
* Changing the Shape text formatting

For more information about the Undo and Redo commands, see [Undo and Redo](./undo-redo).

Changes made through the [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape) and [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape) methods are not added to the Undo stack.

## Configure Shapes and Text Boxes in code

### Add Shapes to the sheet model

Set the `shapes` collection of a sheet to render Shapes when the sheet loads. Each Shape uses `left` and `top` in pixels from the top-left corner of the sheet. The `isTextBox` property must be `true` for a Text Box.

The following example adds a Rounded Rectangle and a Text Box to the first sheet.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

export default function App() {
    const sheets = [{
        shapes: [
            {
                id: 'shape-1',
                type: 'Rounded Rectangle',
                left: 50,
                top: 50,
                width: 200,
                height: 120,
                text: 'Rounded Rectangle',
                style: { fillColor: '#176481', outline: '2px solid #000000', color: '#FFFFFF' }
            },
            {
                id: 'text-box-1',
                type: 'Text Box',
                isTextBox: true,
                left: 300,
                top: 50,
                width: 220,
                height: 100,
                text: 'Text Box content',
                style: { fillColor: '#FFFFFF', outline: '1px solid #BCBCBC' }
            }
        ]
    }];
    return (
        <SpreadsheetComponent sheets={sheets}></SpreadsheetComponent>
    );
}
const root = createRoot(document.getElementById('root'));
root.render(<App />);
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetModel, ShapeModel } from '@syncfusion/ej2-react-spreadsheet';

export default function App() {
    const shapes: ShapeModel[] = [
        {
            id: 'shape-1',
            type: 'Rounded Rectangle',
            left: 50,
            top: 50,
            width: 200,
            height: 120,
            text: 'Rounded Rectangle',
            style: { fillColor: '#176481', outline: '2px solid #000000', color: '#FFFFFF' }
        },
        {
            id: 'text-box-1',
            type: 'Text Box',
            isTextBox: true,
            left: 300,
            top: 50,
            width: 220,
            height: 100,
            text: 'Text Box content',
            style: { fillColor: '#FFFFFF', outline: '1px solid #BCBCBC' }
        }
    ];
    const sheets: SheetModel[] = [{ shapes: shapes }];
    return (
        <SpreadsheetComponent sheets={sheets}></SpreadsheetComponent>
    );
}
const root = createRoot(document.getElementById('root')!);
root.render(<App />);
{% endhighlight %}
{% endtabs %}

### Insert, select, and delete a Shape with methods

Use the following methods to change Shapes from code:

* [insertShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#insertshape): Inserts one or more Shapes into the active sheet.
* [selectShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#selectshape): Selects a Shape by its `id`. If you omit the `id`, the last Shape on the active sheet is selected.
* [deselectShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deselectshape): Removes the selection from the active Shape.
* [deleteShape](https://ej2.syncfusion.com/react/documentation/api/spreadsheet/index-default#deleteshape): Deletes a Shape by its `id` from the active sheet, or from the sheet that you pass as the second argument.

The following example inserts an Ellipse, selects it, and deletes it with buttons.

{% tabs %}
{% highlight js tabtitle="app.jsx" %}
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

export default function App() {
    const spreadsheetRef = React.useRef(null);
    return (
        <div>
            <button onClick={() => spreadsheetRef.current?.insertShape([{
                id: 'shape-2',
                type: 'Ellipse',
                left: 100,
                top: 200,
                width: 180,
                height: 120,
                style: { fillColor: '#F07132', outline: '2px solid #B6502B' }
            }])}>Insert Shape</button>
            <button onClick={() => spreadsheetRef.current?.selectShape('shape-2')}>Select Shape</button>
            <button onClick={() => spreadsheetRef.current?.deselectShape()}>Deselect Shape</button>
            <button onClick={() => spreadsheetRef.current?.deleteShape('shape-2')}>Delete Shape</button>
            <SpreadsheetComponent ref={spreadsheetRef}></SpreadsheetComponent>
        </div>
    );
}
const root = createRoot(document.getElementById('root'));
root.render(<App />);
{% endhighlight %}
{% highlight ts tabtitle="app.tsx" %}
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, ShapeModel } from '@syncfusion/ej2-react-spreadsheet';

export default function App() {
    const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);
    const newShape: ShapeModel = {
        id: 'shape-2',
        type: 'Ellipse',
        left: 100,
        top: 200,
        width: 180,
        height: 120,
        style: { fillColor: '#F07132', outline: '2px solid #B6502B' }
    };
    return (
        <div>
            <button onClick={() => spreadsheetRef.current?.insertShape([newShape])}>Insert Shape</button>
            <button onClick={() => spreadsheetRef.current?.selectShape('shape-2')}>Select Shape</button>
            <button onClick={() => spreadsheetRef.current?.deselectShape()}>Deselect Shape</button>
            <button onClick={() => spreadsheetRef.current?.deleteShape('shape-2')}>Delete Shape</button>
            <SpreadsheetComponent ref={spreadsheetRef}></SpreadsheetComponent>
        </div>
    );
}
const root = createRoot(document.getElementById('root')!);
root.render(<App />);
{% endhighlight %}
{% endtabs %}

### Shape model properties

The following properties of the `ShapeModel` control a Shape:

| Property | Description |
|---|---|
| `id` | The unique identifier of the Shape. |
| `type` | The Shape type, such as `Rectangle` or `Text Box`. Use the names in the gallery. |
| `left`, `top` | The position of the Shape in pixels from the top-left corner of the sheet. |
| `width`, `height` | The size of the Shape in pixels. |
| `text` | The plain text of the Shape. |
| `isTextBox` | Set to `true` for a Text Box. |
| `style` | The visual style. See the properties below. |

The `style` object (`ShapeStyleModel`) contains these properties:

| Property | Description |
|---|---|
| `fillColor` | The fill color of the Shape. |
| `outline` | The outline in the format `<width>px <style> <color>`, for example `2px dashed #000000`. |
| `color` | The text color. |
| `fontSize` | The font size of the text, for example `11pt`. |
| `fontWeight` | `normal` or `bold`. |
| `fontStyle` | `normal` or `italic`. |
| `textDecoration` | `none`, `underline`, `line-through`, or `underline line-through`. |

## Open and save Shapes and Text Boxes

Shapes and Text Boxes are included when you open and save an Excel workbook with server-side processing. For more information, see [Open Excel files](./open-excel-files) and [Save Excel files](./save-excel-files).

* **Open**: Supported Excel AutoShapes and Text Boxes are read and converted to Shapes. Position, size, text, rich text, fill, and outline are kept. Text Boxes are identified, including Text Boxes that were changed to another geometry with **Change Shape** in Excel.
* **Save**: Shapes are written back as Excel AutoShapes. Text Boxes are written as Text Boxes. A Shape with Text Box metadata is saved as a Text Box, and a Shape without it is saved as an AutoShape. The geometry, position, size, text, rich text, fill, and outline are kept.

## Notes and limitations

* **Shape types**: Only the Shapes in the gallery are supported. Excel AutoShape types that Spreadsheet does not map are skipped when a file is opened.
* **Formatting**: Only the fill, outline, text, and rich text properties of a Shape are carried through Open and Save. Other Excel formatting for a Shape may not be kept.
* **Change Shape**: The Text Box type cannot be selected in the **Change Shape** gallery.
* **Selection**: Only one Shape can be selected at a time.

## See Also

* [Undo and Redo](./undo-redo)
* [Context menu](./context-menu)
* [Keyboard shortcuts](./keyboard-shortcuts)
* [Images and illustrations](./images-and-illustrations/overview)
* [Open Excel files](./open-excel-files)
* [Save Excel files](./save-excel-files)
