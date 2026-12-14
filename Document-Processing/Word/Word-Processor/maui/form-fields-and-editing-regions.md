---
layout: post
title: Form Fields and Editing Regions in .NET MAUI Document Editor | Syncfusion®
description: Learn how to read form fields and work with editable regions and the restrict editing pane in the Syncfusion® .NET MAUI Document Editor control.
platform: MAUI
control: SfDocumentEditor
documentation: ug
---

# Form Fields and Editing Regions in .NET MAUI Document Editor

## Get form fields

Use the `GetFormFieldsAsync` method to get all form fields in the document with their types and values. Each `FormFieldInfo` provides `Name`, `HelpText`, and `FieldType` (`Text`, `CheckBox`, or `DropDown`). The derived types add the following members:

* `TextFormFieldInfo` – `Value`, `DefaultValue`, `MaxLength`, and `Format`.
* `CheckBoxFormFieldInfo` – `IsChecked`.
* `DropDownFormFieldInfo` – `Items` and `SelectedIndex`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Get Form Fields" Grid.Row="1" Clicked="OnGetFormFieldsClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnGetFormFieldsClicked(object? sender, EventArgs e)
{
    IReadOnlyList<FormFieldInfo> fields = await documentEditor.GetFormFieldsAsync();
    foreach (FormFieldInfo field in fields)
    {
        if (field is TextFormFieldInfo text)
        {
            string? value = text.Value;
        }
    }
}

{% endhighlight %}
{% endtabs %}

## Restrict editing pane

Use the `ShowRestrictEditingPaneAsync` method to show or hide the restrict editing pane. The `show` parameter defaults to `true`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Restrict Editing" Grid.Row="1" Clicked="OnRestrictEditingClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

private async void OnRestrictEditingClicked(object? sender, EventArgs e)
{
    await documentEditor.ShowRestrictEditingPaneAsync(true);
}

{% endhighlight %}
{% endtabs %}

![Show Restrict Editing pane](images\show-restrict-editing-pane.png)

## Insert editing region

Use the `InsertEditingRegionAsync` method to insert an editable region at the current selection. The region can be assigned to a specific user or to everyone when the user parameter is `null`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Insert Editing Region" Grid.Row="1" Clicked="OnInsertEditingRegionClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnInsertEditingRegionClicked(object? sender, EventArgs e)
{
    await documentEditor.InsertEditingRegionAsync();
}

{% endhighlight %}
{% endtabs %}

## Remove editing region

Use the `RemoveEditingRegionAsync` method to remove the editing region at the current selection.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Remove Editing Region" Grid.Row="1" Clicked="OnRemoveEditingRegionClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnRemoveEditingRegionClicked(object? sender, EventArgs e)
{
    await documentEditor.RemoveEditingRegionAsync();
}

{% endhighlight %}
{% endtabs %}

## Navigate to next editing region

Use the `NavigateToNextEditingRegionAsync` method to move the selection to the next editable region available to the current user.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Next Editing Region" Grid.Row="1" Clicked="OnNextEditingRegionClicked" />
</Grid>


{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnNextEditingRegionClicked(object? sender, EventArgs e)
{
    await documentEditor.NavigateToNextEditingRegionAsync();
}

{% endhighlight %}
{% endtabs %}

## Toggle editing region highlight

Use the `ToggleEditingRegionHighlightAsync` method to turn the highlighting of editable regions on or off.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Toggle Editing Region Highlight" Grid.Row="1"  Clicked="OnToggleEditingRegionHighlightClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnToggleEditingRegionHighlightClicked(object? sender, EventArgs e)
{
    await documentEditor.ToggleEditingRegionHighlightAsync();
}

{% endhighlight %}
{% endtabs %}

## Check selection in editing region

Use the `IsSelectionInEditingRegionAsync` method to determine whether the current selection is within an editable region. The method returns `true` if the selection is inside an editing region; otherwise, it returns `false`.

{% tabs %}
{% highlight XAML %}

<Grid RowDefinitions="0.9*, 0.1*">
    <editor:SfDocumentEditor x:Name="documentEditor" />
    <Button Text="Check Editing Region" Grid.Row="1" Clicked="OnCheckEditingRegionClicked" />
</Grid>

{% endhighlight %}

{% highlight C# %}

using Syncfusion.Maui.DocumentEditor;

private async void OnCheckEditingRegionClicked(object? sender, EventArgs e)
{
    bool inRegion = await documentEditor.IsSelectionInEditingRegionAsync();

    System.Diagnostics.Debug.WriteLine( $"Selection is in editing region: {inRegion}");
}

{% endhighlight %}
{% endtabs %}