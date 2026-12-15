---
layout: post
title: Text Format in ASP.NET Core DOCX Editor | Syncfusion
description: Text format properties in ASP.NET Core DOCX Editor enables customizing text appearance with font styles, colors, highlighting, and character formatting options.
platform: document-processing
control: Text Format
documentation: ug
---


# Text Format in ASP.NET Core DOCX Editor

[ASP.NET Core DOCX Editor](https://www.syncfusion.com/docx-editor-sdk/asp-net-core-docx-editor) (Document Editor) supports several text formatting options such as bold, italic, font color, highlight color, and more. This section describes how to modify the formatting for selected text in detail.

## Bold

The bold formatting for selected text can be retrieved or set using the following sample code.

```typescript
//Gets the value for bold formatting of selected text.
let bold : boolean = documenteditor.selection.characterFormat.bold;
//Sets bold formatting for selected text.
documenteditor.selection.characterFormat.bold = true;
```

You can toggle the bold formatting based on existing value at selection.

```typescript
documenteditor.editor.toggleBold();
```

## Italic

The italic formatting for selected text can be retrieved or set using the following sample code.

```typescript
documenteditor.selection.characterFormat.italic= true|false;
```

You can toggle the Italic formatting based on existing value at selection.

```typescript
documenteditor.editor.toggleItalic();
```

## Underline property

The underline style for selected text can be retrieved or set using the following sample code.

```typescript
documenteditor.selection.characterFormat.underline='Single' | 'None';
```

You can toggle the underline style of selected text based on existing value at selection by specifying a value.

```typescript
documenteditor.editor.toggleUnderline('Single');
```

## Strikethrough property

The strikethrough style for selected text can be retrieved or set using the following sample code.

```typescript
documenteditor.selection.characterFormat.strikethrough='Single' | 'Normal';
```

You can toggle the strikethrough style of selected text based on existing value at selection by specifying a value.

```typescript
documenteditor.editor.toggleStrikethrough();
```

## Superscript property

The selected text can be made superscript by using the following sample code.

```typescript
documenteditor.selection.characterFormat.baselineAlignment='Superscript';
```

Use the following code to toggle the selected text between superscript and normal.

```typescript
documenteditor.editor.toggleSuperscript();
```

## Subscript property

The selected text can be made subscript by using the following sample code.

```typescript
documenteditor.selection.characterFormat.baselineAlignment='Subscript';
```

Use the following code to toggle the selected text between subscript and normal.

```typescript
documenteditor.editor.toggleSubscript();
```

You can change subscript or superscript text to normal using the following code.

```typescript
documenteditor.selection.characterFormat.baselineAlignment='Normal';
```

## Change case

You can change the case of the selected text as follows.

```typescript
documenteditor.editor.changeCase('Uppercase'|'Lowercase'|'SentenceCase'|'ToggleCase'|'CapitalizeEachWord');
```

## Size

The size of selected text can be retrieved or set using the following code.

```typescript
documenteditor.selection.characterFormat.fontSize= 32;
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

```typescript
documenteditor.selection.characterFormat.fontColor= 'Pink';
documenteditor.selection.characterFormat.fontColor= '#FFC0CB';
```

## Font

The font style of selected text can be retrieved or set using the following sample code.

```typescript
documenteditor.selection.characterFormat.fontFamily= 'Arial';
```

## Highlight color

The highlight color of the selected text can be retrieved or set using the following sample code.

```typescript
documenteditor.selection.characterFormat.highlightColor= 'Pink';
```

## Bidirectional

The bidi property controls whether selected text is displayed as right-to-left (RTL) or left-to-right (LTR) to support multilingual content. You can get or set this property using the following code.

```typescript
// Get Bidi value of selected text
var bidi = documenteditor.selection.characterFormat.bidi;
 
// Set Bidi for selected text
documenteditor.selection.characterFormat.bidi = true;
```

## Toolbar with options for text formatting


{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/document-editor/asp-net-core/text-format/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Text-format.cs" %}
{% include code-snippet/document-editor/asp-net-core/text-format/document-editor.cs %}
{% endhighlight %}
{% endtabs %}

## Capitalize first letter of sentences

The `autoCorrectOptions.capitalizeFirstLetterOfSentences` property automatically converts the first letter of a new sentence to uppercase while typing, helping users maintain proper sentence capitalization.

A new sentence is identified at:

* The beginning of a paragraph.
* The beginning of a new line after pressing Enter.
* After a sentence-ending delimiter (`.`, `?`, or `!`) followed by a space.

When this option is enabled, capitalization is applied automatically when the user types a space, enters a supported delimiter, or presses Enter.

The following example enables automatic capitalization of the first letter of sentences.

```js
var container = new ej.documenteditor.DocumentEditorContainer({
    documentEditorSettings: {
        autoCorrectOptions: {
            capitalizeFirstLetterOfSentences: true
        }
    }
});
container.appendTo('#container');
```
N> The `capitalizeFirstLetterOfSentences` setting does not capitalize the first letter of sentences inside table cells.

## Online demo

Explore how to apply text formatting in Word documents using the ASP.NET Core DOCX Editor in this live demo [here](https://document.syncfusion.com/demos/docx-editor/asp-net-core/documenteditor/characterformat#/tailwind3).

## See also

* [Feature modules](../asp-net-core/feature-module)
* [Font dialog](../asp-net-core/dialog#font-dialog)
* [Keyboard shortcuts](./keyboard-shortcut#text-formatting)
* [Set the default format in document editor](./how-to/set-default-format-in-document-editor)
* [Customize the font family drop down](./how-to/customize-font-family-drop-down)
