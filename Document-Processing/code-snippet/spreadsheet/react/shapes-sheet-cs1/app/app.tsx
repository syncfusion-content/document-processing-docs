import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetsDirective, SheetDirective, RangesDirective, RangeDirective, ColumnsDirective, ColumnDirective } from '@syncfusion/ej2-react-spreadsheet';
import { projectData } from './datasource';

function App(): React.ReactElement {
  const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

  // Shapes defined in the sheet model are rendered when the sheet loads.
  const statusShapes: any[] = [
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

  const handleCreated = (): void => {
    spreadsheetRef.current.cellFormat({ backgroundColor: '#1F4E79', color: '#FFFFFF', fontWeight: 'bold' }, 'A1:D1');
  };

  // Insert a shape with the insertShape method.
  const addRiskFlag = (): void => {
    spreadsheetRef.current.insertShape([{
      id: 'risk_flag',
      type: 'Diamond',
      address: 'F6',
      width: 200,
      height: 90,
      text: 'Risk: vendor delay',
      style: { backgroundColor: '#FFF2CC', outline: '2px dashed #BF8F00', color: '#7F6000', fontSize: '12pt', fontWeight: 'bold' }
    }]);
  };

  // Delete a shape by its id.
  const removeRiskFlag = (): void => {
    spreadsheetRef.current.deleteShape('risk_flag');
  };

  return (
    <div>
      <button className="e-btn" onClick={addRiskFlag} style={{ marginRight: 8 }}>Add Risk Flag</button>
      <button className="e-btn" onClick={removeRiskFlag}>Remove Risk Flag</button>
      <SpreadsheetComponent ref={spreadsheetRef} created={handleCreated}>
        <SheetsDirective>
          <SheetDirective name="Project Tracker" shapes={statusShapes}>
            <RangesDirective>
              <RangeDirective dataSource={projectData}></RangeDirective>
            </RangesDirective>
            <ColumnsDirective>
              <ColumnDirective width={180}></ColumnDirective>
              <ColumnDirective width={110}></ColumnDirective>
              <ColumnDirective width={110}></ColumnDirective>
              <ColumnDirective width={110}></ColumnDirective>
            </ColumnsDirective>
          </SheetDirective>
        </SheetsDirective>
      </SpreadsheetComponent>
    </div>
  );
}

export default App;

const root = createRoot(document.getElementById('root'));
root.render(<App />);
