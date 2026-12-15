<template>
    <ejs-spreadsheet ref="spreadsheet" :created="created" :height=515>
        <e-sheets>
            <e-sheet name="Invoice">
                <e-ranges>
                    <e-range :dataSource="dataSource"></e-range>
                </e-ranges>
                <e-columns>
                    <e-column :width=200></e-column>
                    <e-column :width=80></e-column>
                    <e-column :width=100></e-column>
                    <e-column :width=110></e-column>
                </e-columns>
            </e-sheet>
        </e-sheets>
    </ejs-spreadsheet>
</template>

<script>
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective, ColumnsDirective, ColumnDirective } from "@syncfusion/ej2-vue-spreadsheet";
import { invoiceData } from './data.js';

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
            dataSource: invoiceData
        }
    },
    methods: {
        created: function () {
            let spreadsheet = this.$refs.spreadsheet;
            spreadsheet.cellFormat({ backgroundColor: '#1F4E79', color: '#FFFFFF', fontWeight: 'bold' }, 'A1:D1');
            spreadsheet.numberFormat('$#,##0.00', 'C2:D5');

            // Add a payment note next to the invoice lines.
            spreadsheet.insertShape([{
                type: 'TextBox',
                isTextBox: true,
                address: 'F2',
                width: 260,
                height: 110,
                text: 'Payment terms\nNet 30 days from the invoice date.\nA 2% discount applies if paid within 10 days.',
                style: { backgroundColor: '#FFF8E1', outline: '1px solid #F2B84B', color: '#3E2F00', fontSize: '11pt' }
            }]);
        }
    }
}
</script>
<style>
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/spreadsheet/index.css';
</style>
