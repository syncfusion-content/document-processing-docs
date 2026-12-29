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
            height={300}
            ref={spreadsheetRef}
            isReadOnly={true}
            created={() => {
                const spreadsheet = spreadsheetRef.current;
                if (spreadsheet) {
                    spreadsheet.enableToolbarItems('Home', [spreadsheetId + '_sorting'], true);
                }
            }}
            contextMenuBeforeOpen={(args) => {
                const spreadsheet = spreadsheetRef.current;
                const insertSheetId = spreadsheetId + '_cmenu_insert_sheet';
                if (spreadsheet && args.items && args.items.some((item) => item.id === insertSheetId)) {
                    spreadsheet.enableContextMenuItems([insertSheetId], true, true);
                }
            }}
            actionBegin={(event) => {
                // The legacy public union does not describe the actionBegin wrapper.
                const args = event as {} as {
                    action: string;
                    args?: { eventArgs?: { modelType?: string } };
                    skipReadOnly?: boolean;
                };
                if (args.action === 'filter' || args.action === 'beforeSort' ||
                    (args.action === 'insert' && args.args && args.args.eventArgs &&
                        args.args.eventArgs.modelType === 'Sheet')) {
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
