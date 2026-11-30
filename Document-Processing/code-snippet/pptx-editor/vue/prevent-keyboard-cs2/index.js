import Vue from 'vue';
import { PptxEditorPlugin, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

Vue.use(PptxEditorPlugin);

new Vue({
    el: '#app',
    template: `<ejs-pptxeditor ref="pptxEditor" style="width: 100%; display: block;" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" v-bind:keyDown='onKeyDown'></ejs-pptxeditor>`,
    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]
    },
    methods: {
        onKeyDown: function (args) {
            let keyCode = args.event.which || args.event.keyCode;
            let isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
            // 67 is the character code for 'C'
            if (isCtrlKey && keyCode === 67) {
                // Prevent built-in editor copy action
                args.isHandled = true;
                args.event.preventDefault();
            }
        }
    }
});
