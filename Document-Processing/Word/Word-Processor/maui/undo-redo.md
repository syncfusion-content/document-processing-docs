---
layout: post
title: Undo and Redo in .NET MAUI DOCX Editor | Syncfusion®
description: Learn about undoing and redoing edits, and checking their availability, in the Syncfusion® .NET MAUI DOCX Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Undo and Redo in .NET MAUI DOCX Editor

The [.NET MAUI DOCX Editor](https://www.syncfusioninternal.com/maui-controls/maui-document-editor) keeps track of the edits made to a document so that they can be reverted with undo and re-applied with redo. The editor exposes the [Undo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_Undo) and [Redo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_Redo) methods to run these actions programmatically, and the [CanUndo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CanUndo)  and [CanRedo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CanRedo) properties to determine whether each action is available.

## Undo an edit

Use the [Undo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_Undo) method to revert the last edit made in the DOCX Editor. The method returns immediately and runs the command on the UI thread. Errors are not reported to the caller.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Undo" Grid.Row="1" Clicked="OnUndoClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private void OnUndoClicked(object? sender, EventArgs e)
{
    documentEditor.Undo();
}

{% endhighlight %}
{% endtabs %}

## Redo an edit

Use the [Redo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_Redo) method to re-apply the last undone edit. The method returns immediately and runs the command on the UI thread. Errors are not reported to the caller.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Redo" Grid.Row="1" Clicked="OnRedoClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private void OnRedoClicked(object? sender, EventArgs e)
{
    documentEditor.Redo();
}

{% endhighlight %}
{% endtabs %}

## Check undo and redo availability

The [CanUndo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CanUndo) property is `true` when there is an edit that can be undone, and [CanRedo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CanRedo) is `true` when there is an undone edit that can be redone. Both properties are read-only and default to `false`. Use them to enable or disable undo and redo controls in your user interface.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

bool canUndo = documentEditor.CanUndo;
bool canRedo = documentEditor.CanRedo;

undoButton.IsEnabled = documentEditor.CanUndo;
redoButton.IsEnabled = documentEditor.CanRedo;

{% endhighlight %}
{% endtabs %}

N> [CanUndo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CanUndo) and [CanRedo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_CanRedo) are read-only bindable properties. They are updated by the editor as edits are made, undone, and redone, so they can be used in data bindings.

## Batch edit

Use the [BeginBatchEditAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_BeginBatchEditAsync) and [EndBatchEditAsync](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.DocumentEditor.SfDocumentEditor.html#Syncfusion_Maui_DocumentEditor_SfDocumentEditor_EndBatchEditAsync) methods so that the document is not laid out after each edit. Call `EndBatchEditAsync` after the edits, for example in a `finally` block.

{% tabs %}
{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

await documentEditor.BeginBatchEditAsync();
try
{
    await documentEditor.InsertTextAsync("Hello");
    await documentEditor.InsertPageBreakAsync();
}
finally
{
    await documentEditor.EndBatchEditAsync();
}

{% endhighlight %}
{% endtabs %}
