import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective } from '@syncfusion/ej2-react-spreadsheet';

const spreadsheetId = 'readonly-customization';
const data = [
    { Item: 'Pen', Quantity: 3 },
    { Item: 'Notebook', Quantity: 1 },
    { Item: 'Pencil', Quantity: 2 }
];

function App() {
    const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

    return (
        <SpreadsheetComponent
            id={spreadsheetId}
            ref={spreadsheetRef}
            isReadOnly={true}
            created={() => {
                const spreadsheet = spreadsheetRef.current;
                if (spreadsheet) {
                    spreadsheet.enableToolbarItems('Home', [spreadsheetId + '_sorting'], true);
                    spreadsheet.enableToolbarItems('View', [
                        spreadsheetId + '_zoom',
                        spreadsheetId + '_zoom_to_100',
                        spreadsheetId + '_zoom_to_selection'
                    ], true);
                }
            }}
            contextMenuBeforeOpen={(args) => {
                const spreadsheet = spreadsheetRef.current;
                const menuIds = [spreadsheetId + '_cmenu_filter', spreadsheetId + '_cmenu_sort'];
                const visibleIds = menuIds.filter((id) => args.items.some((item) => item.id === id));
                if (spreadsheet && visibleIds.length) {
                    spreadsheet.enableContextMenuItems(visibleIds, true, true);
                }
            }}
            actionBegin={(event) => {
                // The legacy public union does not describe the actionBegin wrapper.
                const args = event as {} as {
                    action: string;
                    skipReadOnly?: boolean;
                };
                if (args.action === 'filter' || args.action === 'beforeSort' || args.action === 'zoom') {
                    args.skipReadOnly = true;
                }
            }}
        >
            <SheetsDirective>
                <SheetDirective name="Inventory" activeCell="A1" selectedRange="A1">
                    <RangesDirective>
                        <RangeDirective dataSource={data} />
                    </RangesDirective>
                </SheetDirective>
            </SheetsDirective>
        </SpreadsheetComponent>
    );
}

export default App;

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
