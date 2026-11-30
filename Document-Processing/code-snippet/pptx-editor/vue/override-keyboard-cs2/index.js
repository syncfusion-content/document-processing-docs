import Vue from 'vue';
import { PptxEditorPlugin, Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow } from '@syncfusion/ej2-vue-pptxeditor';

Vue.use(PptxEditorPlugin);

new Vue({
    el: '#app',
    template: `<ejs-pptxeditor ref="pptxEditor" style="width: 100%; display: block;" documentPath="https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx" :enableSlideShow='true' v-bind:keyDown='onKeyDown'></ejs-pptxeditor>`,
    provide: {
        pptxeditor: [Toolbar, ThumbnailView, Magnification, Navigation, Print, SlideShow]
    },
    methods: {
        onKeyDown: function (args) {
            let keyCode = args.event.which || args.event.keyCode;
            let isCtrlKey = (args.event.ctrlKey || args.event.metaKey) ? true : ((keyCode === 17) ? true : false);
            let isEnterKey = keyCode === 13;
            // 116 is the character code for 'F5'
            if (!isCtrlKey && keyCode === 116) {
                // Override default F5 action and start the slide show from the current slide
                args.isHandled = true;
                args.event.preventDefault();
                this.$refs.pptxEditor.startSlideShowFromCurrent();
            } else if (isCtrlKey && isEnterKey) {
                // Define a new Ctrl + Enter shortcut to start the slide show from the beginning
                args.isHandled = true;
                this.$refs.pptxEditor.startSlideShowFromBeginning();
            }
        }
    }
});
