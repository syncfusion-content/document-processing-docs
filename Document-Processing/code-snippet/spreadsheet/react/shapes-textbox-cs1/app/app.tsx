import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { invoiceData } from './datasource';

function App(): React.ReactElement {
  const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

  const handleCreated = (): void => {
    const spreadsheet = spreadsheetRef.current;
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
  };

  return (
    <SpreadsheetComponent ref={spreadsheetRef} created={handleCreated}>
      <SheetsDirective>
        <SheetDirective name="Invoice">
          <RangesDirective>
            <RangeDirective dataSource={invoiceData}></RangeDirective>
          </RangesDirective>
          <ColumnsDirective>
            <ColumnDirective width={200}></ColumnDirective>
            <ColumnDirective width={80}></ColumnDirective>
            <ColumnDirective width={100}></ColumnDirective>
            <ColumnDirective width={110}></ColumnDirective>
          </ColumnsDirective>
        </SheetDirective>
      </SheetsDirective>
    </SpreadsheetComponent>
  );
}

export default App;

const root = createRoot(document.getElementById('root'));
root.render(<App />);
