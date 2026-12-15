import { Component, ViewChild } from '@angular/core';
import { SpreadsheetComponent, SpreadsheetAllModule } from '@syncfusion/ej2-angular-spreadsheet';
import { projectData } from './datasource';

@Component({
    imports: [
        SpreadsheetAllModule
    ],
    standalone: true,
    selector: 'app-container',
    template: `<div>
        <button class="e-btn" (click)="addRiskFlag()" style="margin-right: 8px">Add Risk Flag</button>
        <button class="e-btn" (click)="removeRiskFlag()">Remove Risk Flag</button>
        <ejs-spreadsheet #spreadsheet (created)="created()">
            <e-sheets>
                <e-sheet name="Project Tracker" [shapes]="shapes">
                    <e-ranges>
                        <e-range [dataSource]="data"></e-range>
                    </e-ranges>
                    <e-columns>
                        <e-column [width]=180></e-column>
                        <e-column [width]=110></e-column>
                        <e-column [width]=110></e-column>
                        <e-column [width]=110></e-column>
                    </e-columns>
                </e-sheet>
            </e-sheets>
        </ejs-spreadsheet>
    </div>`
})
export class AppComponent {
    @ViewChild('spreadsheet')
    spreadsheetObj: SpreadsheetComponent | undefined;
    data: Object[] = projectData;

    // Shapes defined in the sheet model are rendered when the sheet loads.
    public shapes: any[] = [
        {
            id: 'status_on_track',
            type: 'RoundRect',
            address: 'F2',
            width: 200,
            height: 60,
            text: 'Overall status: On track',
            style: { backgroundColor: '#2E7D32', outline: '2px solid #1B5E20', color: '#FFFFFF', fontSize: '13pt', fontWeight: 'bold' }
        }
    ];

    created() {
        this.spreadsheetObj!.cellFormat({ backgroundColor: '#1F4E79', color: '#FFFFFF', fontWeight: 'bold' }, 'A1:D1');
    }

    // Insert a shape with the insertShape method.
    addRiskFlag() {
        this.spreadsheetObj!.insertShape([{
            id: 'risk_flag',
            type: 'Diamond',
            address: 'F6',
            width: 200,
            height: 90,
            text: 'Risk: vendor delay',
            style: { backgroundColor: '#FFF2CC', outline: '2px dashed #BF8F00', color: '#7F6000', fontSize: '12pt', fontWeight: 'bold' }
        }]);
    }

    // Delete a shape by its id.
    removeRiskFlag() {
        this.spreadsheetObj!.deleteShape('risk_flag');
    }
}
