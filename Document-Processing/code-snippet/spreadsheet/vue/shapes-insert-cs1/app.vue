<template>
    <ejs-spreadsheet ref="spreadsheet" :created="created" :height=515>
        <e-sheets>
            <e-sheet name="Regional Sales" :shapes="shapes">
                <e-ranges>
                    <e-range :dataSource="dataSource"></e-range>
                </e-ranges>
                <e-columns>
                    <e-column :width=120></e-column>
                    <e-column :width=100></e-column>
                    <e-column :width=100></e-column>
                    <e-column :width=100></e-column>
                    <e-column :width=100></e-column>
                </e-columns>
            </e-sheet>
        </e-sheets>
    </ejs-spreadsheet>
</template>

<script>
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective, ColumnsDirective, ColumnDirective } from "@syncfusion/ej2-vue-spreadsheet";
import { salesData } from './data.js';

export default {
    name: "App",
    components: {
        "ejs-spreadsheet": SpreadsheetComponent,
        "e-sheets": SheetsDirective,
        "e-sheet": SheetDirective,
        "e-ranges": RangesDirective,
        "e-range": RangeDirective,
        "e-columns": ColumnsDirective,
        "e-column": ColumnDirective
    },
    data: () => {
        return {
            dataSource: salesData,
            // Highlight the best region with a shape defined in the sheet model.
            shapes: [
                {
                    type: 'RoundRect',
                    address: 'G2',
                    width: 240,
                    height: 90,
                    text: 'Top region: West\n$1.42M annual sales',
                    style: { backgroundColor: '#1F4E79', outline: '2px solid #12324F', color: '#FFFFFF', fontSize: '14pt', fontWeight: 'bold' }
                }
            ]
        }
    },
    methods: {
        created: function () {
            let spreadsheet = this.$refs.spreadsheet;

            // Format the header row and the sales values.
            spreadsheet.cellFormat({ backgroundColor: '#1F4E79', color: '#FFFFFF', fontWeight: 'bold', textAlign: 'center' }, 'A1:E1');
            spreadsheet.numberFormat('$#,##0', 'B2:E6');

            // Mark the Q4 result with a shape inserted by the insertShape method.
            spreadsheet.insertShape([
                {
                    type: 'Star5',
                    address: [7, 6], // Cell G8 (zero-based row 7, column 6)
                    width: 120,
                    height: 120,
                    text: 'Q4 target met',
                    style: { backgroundColor: '#FFC000', outline: '2px solid #BF8F00', color: '#1F1F1F', fontSize: '10pt', fontWeight: 'bold' }
                }
            ]);
        }
    }
}
</script>
<style>
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/spreadsheet/index.css';
</style>
