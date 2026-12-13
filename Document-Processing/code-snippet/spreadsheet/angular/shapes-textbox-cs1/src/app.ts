import { Component, ViewChild } from '@angular/core';
import { SpreadsheetComponent, SpreadsheetAllModule } from '@syncfusion/ej2-angular-spreadsheet';
import { invoiceData } from './datasource';

@Component({
    imports: [
        SpreadsheetAllModule
    ],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-spreadsheet #spreadsheet (created)="created()">
        <e-sheets>
            <e-sheet name="Invoice">
                <e-ranges>
                    <e-range [dataSource]="data"></e-range>
                </e-ranges>
                <e-columns>
                    <e-column [width]=200></e-column>
                    <e-column [width]=80></e-column>
                    <e-column [width]=100></e-column>
                    <e-column [width]=110></e-column>
                </e-columns>
            </e-sheet>
        </e-sheets>
    </ejs-spreadsheet>`
})
export class AppComponent {
    @ViewChild('spreadsheet')
    spreadsheetObj: SpreadsheetComponent | undefined;
    data: Object[] = invoiceData;

    created() {
        const spreadsheet = this.spreadsheetObj!;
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
