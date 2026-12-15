---
layout: post
title: Text Format in TypeScript DOCX Editor | Syncfusion
description: Text format properties in TypeScript DOCX Editor enables customizing text appearance with font styles, colors, highlighting, and character formatting options.
platform: document-processing
control: Text format 
documentation: ug
domainurl: ##DomainURL##
---

# Text Format in TypeScript DOCX Editor

[TypeScript DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/javascript-docx-editor) (Document Editor) supports several formatting options for text like bold, italic, font color, highlight color, and more. This section describes how to modify the formatting for selected text in detail.

## Bold

The bold formatting for selected text can be retrieved or set by using the following sample code.

```ts

//Gets the value for bold formatting of selected text.
let bold : boolean = documenteditor.selection.characterFormat.bold;
//Sets bold formatting for selected text.
documenteditor.selection.characterFormat.bold = true;

```

You can toggle the bold formatting based on the existing value at the selection. Refer to the following sample code.

```ts
documenteditor.editor.toggleBold();
```

## Italic

The italic formatting for selected text can be retrieved or set by using the following sample code.

```ts
//Gets the value for italic formatting of selected text.
let italic : boolean = documenteditor.selection.characterFormat.italic;
//Sets italic formatting for selected text.
documenteditor.selection.characterFormat.italic = true|false;
```

You can toggle the italic formatting based on the existing value at the selection. Refer to the following sample code.

```ts
documenteditor.editor.toggleItalic();
```

## Underline property

The underline style for selected text can be retrieved or set by using the following sample code.

```ts
//Gets the value for underline formatting of selected text.
let underline : Underline = documenteditor.selection.characterFormat.underline;
//Sets underline formatting for selected text.
documenteditor.selection.characterFormat.underline = 'Single' | 'None';
```

You can toggle the underline style of selected text based on the existing value at the selection by specifying a value. Refer to the following sample code.

```ts
documenteditor.editor.toggleUnderline('Single');
```

## Strikethrough property

The strikethrough style for selected text can be retrieved or set by using the following sample code.

```ts
//Gets the value for strikethrough formatting of selected text.
let strikethrough : Strikethrough = documenteditor.selection.characterFormat.strikethrough;
//Sets strikethrough formatting for selected text.
documenteditor.selection.characterFormat.strikethrough = 'Single' | 'Normal';
```

You can toggle the strikethrough style of selected text based on the existing value at the selection by specifying a value. Refer to the following sample code.

```ts
documenteditor.editor.toggleStrikethrough();
```

## Superscript property

The selected text can be made superscript by using the following sample code.

```ts
//Gets the value for baselineAlignment formatting of selected text.
let baselineAlignment : BaselineAlignment = documenteditor.selection.characterFormat.baselineAlignment;
//Sets baselineAlignment formatting for selected text.
documenteditor.selection.characterFormat.baselineAlignment = 'Superscript';
```

Toggle the selected text as superscript or normal using the following sample code.

```ts
documenteditor.editor.toggleSuperscript();
```

## Subscript property

The selected text can be made subscript by using the following sample code.

```ts
//Gets the value for baselineAlignment formatting of selected text.
let baselineAlignment : BaselineAlignment = documenteditor.selection.characterFormat.baselineAlignment;
//Sets baselineAlignment formatting for selected text.
documenteditor.selection.characterFormat.baselineAlignment = 'Subscript';
```

Toggle the selected text as subscript or normal using the following sample code.

```ts
documenteditor.editor.toggleSubscript();
```

You can make a subscript or superscript text as normal using the following code.

```ts
documenteditor.selection.characterFormat.baselineAlignment = 'Normal';
```

## Change case

You can apply different case formatting based on the selected text. Refer to the following sample code.

```ts
documenteditor.editor.changeCase('Uppercase'|'Lowercase'|'SentenceCase'|'ToggleCase'|'CapitalizeEachWord');
```

## Size

The size of selected text can be retrieved or set using the following code.

```ts
//Gets the value for fontSize formatting of selected text.
let fontSize : number = documenteditor.selection.characterFormat.fontSize;
//Sets fontSize formatting for selected text.
documenteditor.selection.characterFormat.fontSize = 32;
```

## Color

### Change font color by UI option

In the DOCX Editor, the Text Properties pane features two icons for managing text color within the user interface (UI):

* **Colored Box:** This icon visually represents the **current color** applied to the selected text.
* **Text (A) Icon:** Clicking this icon allows users **to modify the color** of the selected text by choosing a new color from the available options.

This Font Color option appears as follows.

![Font Color](images/fontColor.PNG)

### Change font color by code

The color of selected text can be retrieved or set using the following code.

```ts
//Gets the value for fontColor formatting of selected text.
let fontColor : string = documenteditor.selection.characterFormat.fontColor;
//Sets fontColor formatting for selected text.
documenteditor.selection.characterFormat.fontColor = 'Pink';
documenteditor.selection.characterFormat.fontColor = '#FFC0CB';
```

## Font

The font style of selected text can be retrieved or set using the following sample code.

```ts
//Gets the value for fontFamily formatting of selected text.
let baselineAlignment : string = documenteditor.selection.characterFormat.fontFamily;
//Sets fontFamily formatting for selected text.
documenteditor.selection.characterFormat.fontFamily = 'Arial';
```

## Highlight color

The highlight color of the selected text can be retrieved or set using the following sample code.

```ts
//Gets the value for highlightColor formatting of selected text.
let highlightColor : HighlightColor = documenteditor.selection.characterFormat.highlightColor;
//Sets highlightColor formatting for selected text.
documenteditor.selection.characterFormat.highlightColor = 'Pink';
```

N> 1. Character scaling and spacing present in the input Word document will be preserved in the exported Word document. N> 2. Scaling is implemented using the letterSpacing property, which may present compatibility problems. For more information, please refer to this [link](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/letterSpacing#browser_compatibility)

## Bidirectional

The bidi property controls whether selected text is displayed as right-to-left (RTL) or left-to-right (LTR) for proper multilingual formatting. You can get or set this property using the following code example.

```ts
// Get Bidi value of selected text
let bidi: boolean = documenteditor.selection.characterFormat.bidi;

// Set Bidi for selected text
documenteditor.selection.characterFormat.bidi= true;
```

## Toolbar with options for text formatting

Refer to the following example.



{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/document-editor/javascript-es6/text-format-cs1/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/document-editor/javascript-es6/text-format-cs1/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "/document-processing/code-snippet/document-editor/javascript-es6/text-format-cs1" %}

## Capitalize first letter of sentences

The `autoCorrectOptions.capitalizeFirstLetterOfSentences` property automatically converts the first letter of a new sentence to uppercase while typing, helping users maintain proper sentence capitalization.

A new sentence is identified at:

* The beginning of a paragraph.
* The beginning of a new line after pressing Enter.
* After a sentence-ending delimiter (`.`, `?`, or `!`) followed by a space.

When this option is enabled, capitalization is applied automatically when the user types a space, enters a supported delimiter, or presses Enter.

The following example enables automatic capitalization of the first letter of sentences.

```ts
let documenteditor: DocumentEditor = new DocumentEditor({
    documentEditorSettings: {
        autoCorrectOptions: {
            capitalizeFirstLetterOfSentences: true
        }
    }
});
```
N> The `capitalizeFirstLetterOfSentences` setting does not capitalize the first letter of sentences inside table cells.

## Online demo

Explore how to apply text formatting in Word documents using the JavaScript DOCX Editor in this live [JavaScript Text Format demo](https://document.syncfusion.com/demos/docx-editor/javascript/#/material3/document-editor/character-formatting.html).

## See also

* [Feature modules](./feature-module)
* [Font dialog](./dialog#font-dialog)
* [Keyboard shortcuts](./keyboard-shortcut#text-formatting)
* [Set the default format in document editor](./how-to/set-default-format-in-document-editor)
* [Customize the font family drop down](./how-to/customize-font-family-drop-down)
