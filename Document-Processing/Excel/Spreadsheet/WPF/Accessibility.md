---

layout: post

title: Accessibility in WPF Spreadsheet control | Syncfusion®

description: Learn here all about accessibility support in Syncfusion® WPF Spreadsheet control, its supported elements, and how to inspect accessibility information.

platform: document-processing

control: SfSpreadsheet

documentation: ug

---

# Accessibility in WPF Spreadsheet

The WPF Spreadsheet control supports Microsoft UI Automation, allowing accessibility tools to identify and inspect the Spreadsheet and its child elements.

Accessibility support is available for the following elements:

* Spreadsheet
* Formula Bar
* Name Box
* Formula Text Box
* End Edit button
* Cancel Edit button
* Cell Grid
* Individual cells

Each supported element has a dedicated automation peer that exposes the element to the UI Automation framework. This enables accessibility tools to retrieve information about the Spreadsheet elements and navigate through them in the UI Automation tree.

Use the Inspect tool (Inspect.exe) from the Windows SDK to view accessibility information exposed by the WPF Spreadsheet control.

1. Run the application containing the Spreadsheet control.
2. Open Inspect.exe.
3. Hover over the Spreadsheet control.
4. Expand the Spreadsheet node in the UI Automation tree.
5. Navigate through elements such as the Formula Bar, Cell Grid, and Cells.


![WPF-Accessibility](Accessibility_images/wpf-Accessibility.gif)

The Inspect tool displays the Spreadsheet and its supported child elements in the UI Automation tree, enabling accessibility tools to identify and inspect available UI elements.
