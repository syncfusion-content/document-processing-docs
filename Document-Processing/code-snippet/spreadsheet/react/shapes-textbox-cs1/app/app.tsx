import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent } from '@syncfusion/ej2-react-spreadsheet';

function App(): React.ReactElement {
  const spreadsheetRef = React.useRef<SpreadsheetComponent>(null);

  const handleCreated = () => {
    const spreadsheet = spreadsheetRef.current;
    spreadsheet.insertShape([{
      type: 'TextBox',
      isTextBox: true,
      address: 'B3',
      width: 240,
      height: 70,
      text: 'Quarterly notes\nReview the totals.',
      style: { fillColor: '#FFFFFF', outline: '1px solid #BCBCBC', color: '#000000', fontSize: '12pt' }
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
