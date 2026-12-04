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

## Inspecting accessibility information

Use the Inspect tool to view the accessibility information exposed by the WPF Spreadsheet control.

### Locating the Inspect tool

Inspect.exe is included with the Windows Software Development Kit and is typically available in the following location:

`C:\Program Files (x86)\Windows Kits\10\bin\<SDK version>\<platform>\Inspect.exe`

Select the appropriate platform-specific version, such as x64 or x86, based on the application environment.

### Inspecting the WPF Spreadsheet

To inspect the Spreadsheet accessibility information:

1. Run the WPF application containing the Spreadsheet control.
2. Open Inspect.exe from the Windows SDK installation directory.
3. Move the mouse pointer over the Spreadsheet control.
4. Select and expand the Spreadsheet element in the Inspect tree view.
5. Navigate through the Formula Bar, Cell Grid, and individual cell elements.

![WPF-Accessibility](Accessibility_images/wpf-Accessibility.png)

The Inspect tool displays the Spreadsheet and its supported child elements in the UI Automation tree. Expanding the Spreadsheet element allows accessibility tools to identify and inspect the Formula Bar, Cell Grid, and individual cells.
