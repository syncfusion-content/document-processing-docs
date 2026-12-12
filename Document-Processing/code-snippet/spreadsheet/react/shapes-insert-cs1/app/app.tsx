import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

function App(): React.ReactElement {
  const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

  const handleCreated = () => {
    const spreadsheet = spreadsheetRef.current;
    spreadsheet.insertShape([
      // address as a cell name
      { type: 'RoundRect', address: 'C5', width: 160, height: 80 },
      // address as zero-based [rowIndex, columnIndex]; [4, 2] is also cell C5
      { type: 'Star5', address: [10, 6], width: 100, height: 100 }
    ]);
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
