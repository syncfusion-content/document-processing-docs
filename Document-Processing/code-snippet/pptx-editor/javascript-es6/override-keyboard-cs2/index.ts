import { PptxEditor, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow, PptxEditorKeyDownEventArgs } from '@syncfusion/ej2-pptxeditor';

// Inject required modules.
PptxEditor.Inject(Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow);

// Initialize PPTX Editor.
let pptxEditor: PptxEditor = new PptxEditor({
    documentPath: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx',
    enableSlideShow: true
});

pptxEditor.appendTo('#pptxEditor');

// Override keyboard shortcut inside keyDown event.
pptxEditor.keyDown = function (args: PptxEditorKeyDownEventArgs): void {
    let keyCode: number = args.event.which || args.event.keyCode;

    let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);

    // 13 is the character code for 'Enter'
    let isEnterKey: boolean = keyCode === 13;

    // 116 is the character code for 'F5'
    if (!isCtrlKey && keyCode === 116) {
        // Override default F5 action and start the slide show from the current slide
        args.isHandled = true;
        args.event.preventDefault();
        pptxEditor.startSlideShowFromCurrent();
    } else if (isCtrlKey && isEnterKey) {
        // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
        args.isHandled = true;
        pptxEditor.startSlideShowFromBeginning();
    }
};
