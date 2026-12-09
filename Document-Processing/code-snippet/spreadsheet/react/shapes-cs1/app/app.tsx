import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetModel, ShapeModel } from '@syncfusion/ej2-react-spreadsheet';

function App(): React.ReactElement {
  // Shapes declared in the sheet model are rendered when the sheet loads.
  const shapes: ShapeModel[] = [
    {
      id: 'shape-rect-1',
      type: 'RoundRect',
      left: 50,
      top: 50,
      width: 200,
      height: 120,
      text: 'Rounded Rectangle',
      style: { backgroundColor: '#176481', outline: '2px solid #000000', color: '#FFFFFF' }
    },
    {
      id: 'text-box-1',
      type: 'TextBox',
      isTextBox: true,
      left: 300,
      top: 50,
      width: 220,
      height: 100,
      text: 'Text Box content',
      style: { backgroundColor: '#FFFFFF', outline: '1px solid #BCBCBC' }
    }
  ];
  const sheets: SheetModel[] = [{ shapes: shapes }];

  return (
    <div>
      <SpreadsheetComponent sheets={sheets}></SpreadsheetComponent>
    </div>
  );
}

export default App;

const root = createRoot(document.getElementById('root')!);
root.render(<App />);
