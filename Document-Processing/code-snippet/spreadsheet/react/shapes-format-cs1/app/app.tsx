import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

function App(): React.ReactElement {
  const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

  const handleCreated = () => {
    const spreadsheet = spreadsheetRef.current;
    spreadsheet.insertShape([{
      type: 'Hexagon',
      address: 'B3',
      width: 200,
      height: 120,
      text: 'Styled shape',
      style: {
        fillColor: '#FFE699',
        outline: '3px dashed #C00000',
        color: '#1F4E79',
        fontFamily: 'Georgia',
        fontSize: '16pt',
        fontWeight: 'bold',
        fontStyle: 'italic'
      }
    }]);
  };

  return (
    <div>
      <SpreadsheetComponent ref={spreadsheetRef} created={handleCreated} />
    </div>
  );
}

export default App;

const root = createRoot(document.getElementById('root'));
root.render(<App />);
