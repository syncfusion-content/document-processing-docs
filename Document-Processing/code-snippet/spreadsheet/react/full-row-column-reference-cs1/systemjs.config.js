System.config({
    transpiler: "ts",
    typescriptOptions: {
        target: "es5",
        module: "commonjs",
        moduleResolution: "node",
        emitDecoratorMetadata: true,
        experimentalDecorators: true,
        "jsx": "react"
    },
    meta: {
        'typescript': {
            "exports": "ts"
        }
    },
    map: {
        app: 'app',
        ts: "https://unpkg.com/plugin-typescript@4.0.10/lib/plugin.js",
        typescript: "https://unpkg.com/typescript@2.2.2/lib/typescript.js",
        "@syncfusion/ej2-base": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-base@36.1.32/dist/ej2-base.umd.min.js",
        "@syncfusion/ej2-data": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-data/dist/ej2-data.umd.min.js",
        "@syncfusion/ej2-lists": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-lists/dist/ej2-lists.umd.min.js",
        "@syncfusion/ej2-navigations": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-navigations@36.1.32/dist/ej2-navigations.umd.min.js",
        "@syncfusion/ej2-notifications": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-notifications/dist/ej2-notifications.umd.min.js",
        "@syncfusion/ej2-popups": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-popups/dist/ej2-popups.umd.min.js",
        "@syncfusion/ej2-dropdowns": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-dropdowns@36.1.32/dist/ej2-dropdowns.umd.min.js",
        "@syncfusion/ej2-inputs": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-inputs@36.1.32/dist/ej2-inputs.umd.min.js",
        "@syncfusion/ej2-splitbuttons": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-splitbuttons/dist/ej2-splitbuttons.umd.min.js",
        "@syncfusion/ej2-buttons": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-buttons@36.1.32/dist/ej2-buttons.umd.min.js",
        "@syncfusion/ej2-calendars": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-calendars/dist/ej2-calendars.umd.min.js",
        "@syncfusion/ej2-excel-export": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-excel-export/dist/ej2-excel-export.umd.min.js",
        "@syncfusion/ej2-pdf-export": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-pdf-export/dist/ej2-pdf-export.umd.min.js",
        "@syncfusion/ej2-file-utils": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-file-utils/dist/ej2-file-utils.umd.min.js",
        "@syncfusion/ej2-compression": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-compression/dist/ej2-compression.umd.min.js",
        "@syncfusion/ej2-grids": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-grids@36.1.32/dist/ej2-grids.umd.min.js",
        "@syncfusion/ej2-charts": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-charts@36.1.32/dist/ej2-charts.umd.min.js",
        "@syncfusion/ej2-svg-base": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-svg-base/dist/ej2-svg-base.umd.min.js",
        "@syncfusion/ej2-xlsx": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-xlsx@36.1.32/dist/ej2-xlsx.umd.min.js",
        "@syncfusion/ej2-xlsx-renderer": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-xlsx-renderer@36.1.32/dist/ej2-xlsx-renderer.umd.min.js",
        "@syncfusion/ej2-calculate": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-calculate@36.1.32/dist/ej2-calculate.umd.min.js",
        "@syncfusion/ej2-office-chart": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-office-chart/dist/ej2-office-chart.umd.min.js",
        "@syncfusion/ej2-interactive-chat": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-interactive-chat@36.1.32/dist/ej2-interactive-chat.umd.min.js",
        "@syncfusion/ej2-querybuilder": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-querybuilder/dist/ej2-querybuilder.umd.min.js",
        "@syncfusion/ej2-pdf": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-pdf@36.1.32/dist/ej2-pdf.umd.min.js",
        "@syncfusion/ej2-office-common": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-office-common@36.1.32/dist/ej2-office-common.umd.min.js",
        "@syncfusion/ej2-markdown-converter": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-markdown-converter/dist/ej2-markdown-converter.umd.min.js",
        "@syncfusion/ej2-layouts": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-layouts@36.1.32/dist/ej2-layouts.umd.min.js",
        "@syncfusion/ej2-progressbar": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-progressbar/dist/ej2-progressbar.umd.min.js",
        "@syncfusion/ej2-spreadsheet": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-spreadsheet@36.1.32/dist/ej2-spreadsheet.umd.min.js",
        "@syncfusion/ej2-react-base": "https://cdn.syncfusion.com/ej2/36.1.28/ej2-react-base/dist/ej2-react-base.umd.min.js",
        "@syncfusion/ej2-react-spreadsheet": "https://cdn.jsdelivr.net/npm/@syncfusion/ej2-react-spreadsheet@36.1.32/dist/ej2-react-spreadsheet.umd.min.js",
        "react-dom/client": "https://unpkg.com/react-dom@18.2.0/umd/react-dom.production.min.js",
        "react-dom": "https://unpkg.com/react-dom@18.2.0/umd/react-dom.production.min.js",
        "react": "https://unpkg.com/react@18.2.0/umd/react.production.min.js",

    },
    packages: {
        'app': { main: 'app', defaultExtension: 'tsx' },
    }

});

System.import('app');
