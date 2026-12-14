import { Component, ViewChild } from '@angular/core';
import { SpreadsheetComponent, SpreadsheetAllModule } from '@syncfusion/ej2-angular-spreadsheet';
import { salesData } from './datasource';

@Component({
    imports: [
        SpreadsheetAllModule
    ],
    standalone: true,
    selector: 'app-container',
    template: `<ejs-spreadsheet #spreadsheet (created)="created()">
        <e-sheets>
            <e-sheet name="Regional Sales" [shapes]="shapes">
                <e-ranges>
                    <e-range [dataSource]="data"></e-range>
                </e-ranges>
                <e-columns>
                    <e-column [width]=120></e-column>
                    <e-column [width]=100></e-column>
                    <e-column [width]=100></e-column>
                    <e-column [width]=100></e-column>
                    <e-column [width]=100></e-column>
                </e-columns>
            </e-sheet>
        </e-sheets>
    </ejs-spreadsheet>`
})
export class AppComponent {
    @ViewChild('spreadsheet')
    spreadsheetObj: SpreadsheetComponent | undefined;
    data: Object[] = salesData;

    // Highlight the best region with a shape defined in the sheet model.
    public shapes: any[] = [
        {
            type: 'RoundRect',
            address: 'G2',
            width: 240,
            height: 90,
            text: 'Top region: West\n$1.42M annual sales',
            style: { backgroundColor: '#1F4E79', outline: '2px solid #12324F', color: '#FFFFFF', fontSize: '14pt', fontWeight: 'bold' }
        }
    ];

    created() {
        const spreadsheet = this.spreadsheetObj!;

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
