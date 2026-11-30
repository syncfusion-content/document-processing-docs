import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService,
    PptxEditorKeyDownEventArgs
} from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-container',
    template: `<ejs-pptxeditor #pptx_editor style="width:100%;display:block" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" [enableSlideShow]=true (keyDown)="onKeyDown($event)"></ejs-pptxeditor>`,
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService]
})

export class AppComponent {
    @ViewChild('pptx_editor')
    public pptxEditor?: PptxEditorComponent;

    public onKeyDown(args: PptxEditorKeyDownEventArgs): void {
          let keyCode: number = args.event.which || args.event.keyCode;
          let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
          let isEnterKey: boolean = keyCode === 13;

          // 116 is the character code for 'F5'
          if (!isCtrlKey && keyCode === 116) {
              // Override default F5 action and start the slide show from the current slide
              args.isHandled = true;
              args.event.preventDefault();
              this.pptxEditor!.startSlideShowFromCurrent();
          } else if (isCtrlKey && isEnterKey) {
              // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
              args.isHandled = true;
              this.pptxEditor!.startSlideShowFromBeginning();
          }
    }
}
