import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

function App() {
  // Shapes defined in the sheet model are rendered when the sheet loads.
  const sheets = [
    {
      shapes: [
        {
          id: 'shape-1',
          type: 'Rounded Rectangle',
          left: 50,
          top: 50,
          width: 200,
          height: 120,
          text: 'Rounded Rectangle',
          style: { fillColor: '#176481', outline: '2px solid #000000', color: '#FFFFFF' }
        },
        {
          id: 'text-box-1',
          type: 'Text Box',
          isTextBox: true,
          left: 300,
          top: 50,
          width: 220,
          height: 100,
          text: 'Text Box content',
          style: { fillColor: '#FFFFFF', outline: '1px solid #BCBCBC' }
        }
      ]
    }
  ];

  return (
    <div>
      <SpreadsheetComponent sheets={sheets}></SpreadsheetComponent>
    </div>
  );
}

export default App;

const root = createRoot(document.getElementById('root'));
root.render(<App />);
