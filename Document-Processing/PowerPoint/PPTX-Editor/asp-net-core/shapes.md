---
layout: post
title: Shapes in Syncfusion ASP.NET Core PPTX Editor Control | Syncfusion
description: Learn how to insert shapes and text boxes, move and resize them, and see supported shape types in the Syncfusion ASP.NET Core PPTX Editor.
platform: document-processing
control: Shapes
documentation: ug
---

# Shapes in ASP.NET Core PPTX Editor

The ASP.NET Core PPTX Editor allows users to add and edit shapes within presentation slides. Shapes can be used to highlight information, create diagrams, organize content, and improve slide design. The editor currently supports inserting text boxes, repositioning shapes on a slide, and resizing them to fit presentation requirements. This page explains how to insert a text box and manage its position and size using the editor interface.

N> Inject the `Editor` module to insert a text box or shape and to position and resize it.

## Supported Shapes

The PPTX Editor supports Lines, Rectangles, Basic Shapes, Block Arrows, Equation Shapes, Flowchart Shapes, and Stars and Banners. Users can insert these shapes, reposition them on slides, resize them, and customize their content and appearance within the editor.

![Supported Shapes](../images/SupportedShapes.png)

## Insert Shape

To insert a shape, go to the **Insert tab**, select **Shapes**, and choose the desired shape. Click or drag on the slide to place the shape.

The following example adds a button that inserts a rectangle. After you click the button, click or drag on the slide to place the shape.

{% tabs %}
{% highlight cshtml tabtitle="index.cshtml" %}

<button type="button" onclick="addRectangle()">Insert Rectangle</button>

<ejs-pptxeditor id="pptxeditor"
                documentPath="https://cdn.syncfusion.com/content/pptxeditor/Sample.pptx">
</ejs-pptxeditor>

<script>
    ej.pptxeditor.PptxEditor.Inject(ej.pptxeditor.Editor);

    function getPptxEditor() {
        return document.getElementById('pptxeditor').ej2_instances[0];
    }

    function addRectangle() {
        getPptxEditor().insertShape('rect');
    }
</script>

{% endhighlight %}
{% endtabs %}

## Insert Text Box

To insert a text box, go to the **Insert** tab and select **Text Box**. Click on the slide to place the text box and start typing.

### Insert Text Box Using the UI

1. Open the **Insert** tab on the ribbon.
2. In the **Text** group, select **Text Box**. The editor arms placement for the next press on the slide.
3. On the slide, do one of the following:
  * Press and drag to draw a text box of the size you need.
  * ClickOnce to place a text box with a default size.
4. Type the text. The caret is already inside the new text box.
5. Select outside the text box to finish editing.

To cancel placement before you place the box, press **Esc**.

N> The **Shapes** gallery on the **Insert** tab also lists **Text Box**. Selecting it from the gallery starts the same placement.

## Positioning the Shape

Each shape has a position on the slide. The editor measures the position from the top-left corner of the slide. To change the position, move the shape with the pointer.

1. Select the shape. The editor shows the selection outline and resize handles.
2. Press the pointer on the shape and drag it to a new place on the slide.
3. Release the pointer. The shape stays at the new position.

A move is one undo step. Undoing the move returns the shape to its previous position.

## Resizing the Shape

Resizing changes the width and height of a selected shape. The editor shows resize handles around the selected shape, with the number and position of handles depends upon on the shape type.

1. Select the shape.
2. Press the pointer on a resize handle and drag it. Drag a corner handle to change the width and height together, or a side handle to change one dimension.
3. Release the pointer. The shape keeps its new size.
