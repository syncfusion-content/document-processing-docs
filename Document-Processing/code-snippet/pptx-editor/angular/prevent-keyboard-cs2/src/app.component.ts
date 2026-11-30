import { Component, ViewEncapsulation } from '@angular/core';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService,
    PptxEditorKeyDownEventArgs
} from '@syncfusion/ej2-angular-pptxeditor';

@Component({
    selector: 'app-container',
    template: `<ejs-pptxeditor #pptx_editor style="width:100%;display:block" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" (keyDown)="onKeyDown($event)"></ejs-pptxeditor>`,
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService]
})

export class AppComponent {

    public onKeyDown(args: PptxEditorKeyDownEventArgs): void {
          let keyCode: number = args.event.which || args.event.keyCode;
          let isCtrlKey: boolean = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
          //67 is the character code for 'C'
          if (isCtrlKey && keyCode === 67) {
              //To prevent copy operation set isHandled to true
              args.isHandled = true;
              args.event.preventDefault();
          }
    }
}
