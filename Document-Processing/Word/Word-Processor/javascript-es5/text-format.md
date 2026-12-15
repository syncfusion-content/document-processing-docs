---
layout: post
title: Text Format in JavaScript DOCX Editor | Syncfusion
description: Text format properties in JavaScript DOCX Editor enables customizing text appearance with font styles, colors, highlighting, and character formatting options.
platform: document-processing
control: Text format 
documentation: ug
domainurl: ##DomainURL##
---

# Text Format in JavaScript DOCX Editor

[JavaScript DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/javascript-docx-editor) (Document Editor) supports several formatting options for text such as bold, italic, font color, highlight color, and more. This section describes how to modify the formatting for selected text in detail.

## Bold

The bold formatting for selected text can be retrieved or set by using the following sample code.

```js
// Gets the value for bold formatting of selected text.
var bold = documenteditor.selection.characterFormat.bold;
// Sets bold formatting for selected text.
documenteditor.selection.characterFormat.bold = true;
```

You can toggle the bold formatting based on the existing value at the selection. Refer to the following sample code.

```js
documenteditor.editor.toggleBold();
```

## Italic

The italic formatting for selected text can be retrieved or set by using the following sample code.

```js
// Gets the value for italic formatting of selected text.
var italic = documenteditor.selection.characterFormat.italic;
// Sets italic formatting for selected text.
documenteditor.selection.characterFormat.italic = true;
```

You can toggle the italic formatting based on the existing value at the selection. Refer to the following sample code.

```js
documenteditor.editor.toggleItalic();
```

## Underline property

The underline style for selected text can be retrieved or set by using the following sample code.

```js
// Gets the value for underline formatting of selected text.
var underline = documenteditor.selection.characterFormat.underline;
// Sets underline formatting for selected text.
documenteditor.selection.characterFormat.underline = 'Single';
```

You can toggle the underline style of selected text based on the existing value at the selection by specifying a value. Refer to the following sample code.

```js
documenteditor.editor.toggleUnderline('Single');
```

## Strikethrough property

The strikethrough style for selected text can be retrieved or set by using the following sample code.

```js
// Gets the value for strikethrough formatting of selected text.
var strikethrough = documenteditor.selection.characterFormat.strikethrough;
// Sets strikethrough formatting for selected text.
documenteditor.selection.characterFormat.strikethrough = 'Single';
```

You can toggle the strikethrough style of selected text based on the existing value at the selection by specifying a value. Refer to the following sample code.

```js
documenteditor.editor.toggleStrikethrough();
```

## Superscript property

The selected text can be made superscript by using the following sample code.

```js
// Gets the value for baselineAlignment formatting of selected text.
var baselineAlignment = documenteditor.selection.characterFormat.baselineAlignment;
// Sets baselineAlignment formatting for selected text.
documenteditor.selection.characterFormat.baselineAlignment = 'Superscript';
```

Toggle the selected text as superscript or normal using the following sample code.

```js
documenteditor.editor.toggleSuperscript();
```

## Subscript property

The selected text can be made subscript by using the following sample code.

```js
// Gets the value for baselineAlignment formatting of selected text.
var baselineAlignment = documenteditor.selection.characterFormat.baselineAlignment;
// Sets baselineAlignment formatting for selected text.
documenteditor.selection.characterFormat.baselineAlignment = 'Subscript';
```

Toggle the selected text as subscript or normal using the following sample code.

```js
documenteditor.editor.toggleSubscript();
```

You can reset subscript or superscript text to normal using the following code.

```js
documenteditor.selection.characterFormat.baselineAlignment = 'Normal';
```

## Change case

You can apply different case formatting to the selected text. Refer to the following sample code.

```js
documenteditor.editor.changeCase('Uppercase');
```

## Size

The size of selected text can be retrieved or set using the following code.

```js
// Gets the value for fontSize formatting of selected text.
var fontSize = documenteditor.selection.characterFormat.fontSize;
// Sets fontSize formatting for selected text.
documenteditor.selection.characterFormat.fontSize = 32;
```

## Color

### Change Font Color by UI Option

In the DOCX Editor, the Text Properties pane features two icons for managing text color within the user interface (UI):

* **Colored Box:** This icon visually represents the **current color** applied to the selected text.
* **Text (A) Icon:** Clicking this icon allows users **to modify the color** of the selected text by choosing a new color from the available options.

This Font Color option appears as follows.

![Font Color](images/fontColor.PNG)

### Change Font Color by Code

The color of selected text can be retrieved or set using the following code.

```js
// Gets the value for fontColor formatting of selected text.
var fontColor = documenteditor.selection.characterFormat.fontColor;
// Sets fontColor formatting for selected text.
documenteditor.selection.characterFormat.fontColor = 'Pink';
documenteditor.selection.characterFormat.fontColor = '#FFC0CB';
```

## Font

The font style of selected text can be retrieved or set using the following sample code.

```js
// Gets the value for fontFamily formatting of selected text.
var fontFamily = documenteditor.selection.characterFormat.fontFamily;
// Sets fontFamily formatting for selected text.
documenteditor.selection.characterFormat.fontFamily = 'Arial';
```

## Highlight color

The highlight color of the selected text can be retrieved or set using the following sample code.

```js
// Gets the value for highlightColor formatting of selected text.
var highlightColor = documenteditor.selection.characterFormat.highlightColor;
// Sets highlightColor formatting for selected text.
documenteditor.selection.characterFormat.highlightColor = 'Pink';
```

N> 1. Character scaling and spacing present in the input Word document are preserved in the exported Word document.
N> 2. Scaling is implemented using the letterSpacing property, which may present compatibility problems. For more information, please refer to this [link](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/letterSpacing#browser_compatibility).

## Bidirectional

The bidi property controls whether selected text is displayed as right-to-left (RTL) or left-to-right (LTR) for proper multilingual formatting. You can retrieve or set this property using the following code example.

```js
// Gets the value for bidi of selected text.
var bidi = documenteditor.selection.characterFormat.bidi;
// Sets bidi for selected text.
documenteditor.selection.characterFormat.bidi = true;
```

## Toolbar with options for text formatting

Refer to the following example.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/document-editor/javascript-es5/text-format-cs1/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/document-editor/javascript-es5/text-format-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/document-editor/javascript-es5/text-format-cs1" %}

## Capitalize first letter of sentences

The `autoCorrectOptions.capitalizeFirstLetterOfSentences` property automatically converts the first letter of a new sentence to uppercase while typing, helping users maintain proper sentence capitalization.

A new sentence is identified at:

* The beginning of a paragraph.
* The beginning of a new line after pressing Enter.
* After a sentence-ending delimiter (`.`, `?`, or `!`) followed by a space.

When this option is enabled, capitalization is applied automatically when the user types a space, enters a supported delimiter, or presses Enter.

The following example enables automatic capitalization of the first letter of sentences.

```js
var documenteditor = new ej.documenteditor.DocumentEditor({
    documentEditorSettings: {
        autoCorrectOptions: {
            capitalizeFirstLetterOfSentences: true
        }
    }
});
```
N> The `capitalizeFirstLetterOfSentences` setting does not capitalize the first letter of sentences inside table cells.

## Online Demo

Explore how to apply text formatting in Word documents using the JavaScript (ES5) DOCX Editor in this live demo [here](https://document.syncfusion.com/demos/docx-editor/javascript-es5/#/material3/document-editor/character-formatting.html).

## See Also

* [Feature modules](./feature-module)
* [Font dialog](./dialog#font-dialog)
* [Keyboard shortcuts](./keyboard-shortcut#text-formatting)
* [Set the default format in document editor](./how-to/set-default-format-in-document-editor)
* [Customize the font family drop down](./how-to/customize-font-family-drop-down)
