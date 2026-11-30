import { PptxEditor, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, PptxEditorKeyDownEventArgs } from '@syncfusion/ej2-pptxeditor';

// Inject required modules.
PptxEditor.Inject(Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow);

// Initialize PPTX Editor.
let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx'
});

pptxEditor.appendTo('#pptxEditor');

// Prevent keyboard shortcut inside keyDown event.
pptxEditor.keyDown = function (args: PptxEditorKeyDownEventArgs): void {
    let keyCode: number = args.event.which || args.event.keyCode;
    let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);

    // 67 is the character code for 'C'
    if (isCtrlKey && keyCode === 67) {
        // Prevent built-in editor copy action
        args.isHandled = true;
        args.event.preventDefault();
    }
};
