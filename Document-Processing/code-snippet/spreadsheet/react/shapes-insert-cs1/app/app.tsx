import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { salesData } from './datasource';

function App(): React.ReactElement {
  const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

  // Highlight the best region with a shape defined in the sheet model.
  const topRegionShape: any[] = [
    {
      type: 'RoundRect',
      address: 'G2',
      width: 240,
      height: 90,
      text: 'Top region: West\n$1.42M annual sales',
      style: { backgroundColor: '#1F4E79', outline: '2px solid #12324F', color: '#FFFFFF', fontSize: '14pt', fontWeight: 'bold' }
    }
  ];

  const handleCreated = (): void => {
    const spreadsheet = spreadsheetRef.current;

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
  };

  return (
    <SpreadsheetComponent ref={spreadsheetRef} created={handleCreated}>
      <SheetsDirective>
        <SheetDirective name="Regional Sales" shapes={topRegionShape}>
          <RangesDirective>
            <RangeDirective dataSource={salesData}></RangeDirective>
          </RangesDirective>
          <ColumnsDirective>
            <ColumnDirective width={120}></ColumnDirective>
            <ColumnDirective width={100}></ColumnDirective>
            <ColumnDirective width={100}></ColumnDirective>
            <ColumnDirective width={100}></ColumnDirective>
            <ColumnDirective width={100}></ColumnDirective>
          </ColumnsDirective>
        </SheetDirective>
      </SheetsDirective>
    </SpreadsheetComponent>
  );
}

export default App;

const root = createRoot(document.getElementById('root'));
root.render(<App />);
