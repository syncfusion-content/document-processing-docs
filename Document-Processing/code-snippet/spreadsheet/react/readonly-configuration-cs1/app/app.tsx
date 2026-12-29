import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective } from '@syncfusion/ej2-react-spreadsheet';

const referenceData = [
    { Item: 'Notebook', Price: 5 },
    { Item: 'Pen', Price: 2 }
];
const inputData = [
    { Item: 'Notebook', Quantity: 1 },
    { Item: 'Pen', Quantity: 3 }
];

function App() {
    const [workbookReadOnly, setWorkbookReadOnly] = React.useState(false);

    return (
        <div className="control-section spreadsheet-control">
            <label className="custom-btn">
                <input
                    type="checkbox"
                    checked={workbookReadOnly}
                    onChange={(event) => setWorkbookReadOnly(event.target.checked)}
                />{' '}
                Make workbook read-only
            </label>
            <SpreadsheetComponent height={300} isReadOnly={workbookReadOnly}>
                <SheetsDirective>
                    <SheetDirective name="Reference" isReadOnly={true}>
                        <RangesDirective>
                            <RangeDirective dataSource={referenceData} />
                        </RangesDirective>
                    </SheetDirective>
                    <SheetDirective name="Input">
                        <RangesDirective>
                            <RangeDirective dataSource={inputData} />
                        </RangesDirective>
                    </SheetDirective>
                </SheetsDirective>
            </SpreadsheetComponent>
        </div>
    );
}

export default App;

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
