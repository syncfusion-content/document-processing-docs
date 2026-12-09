import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SpreadsheetComponent, SheetModel, ShapeModel } from '@syncfusion/ej2-react-spreadsheet';

function Shape() {
    let spreadsheet: SpreadsheetComponent;
    const launchShapes: ShapeModel[] = [
        // --- 1. TOP KPI HIGHLIGHTS (Columns A to G) ---
        {
            id: 'shape_kpi_revenue',
            type: 'RoundRect',
            left: 20,
            top: 52,
            width: 215,
            height: 62,
            text: '$450K Target ARR\n+24% vs Q3 Forecast',
            richText: [
                { text: '$450K Target ARR\n', style: { fontWeight: 'bold', fontSize: '11.5pt', color: '#0f3d68' } },
                { text: '+24% vs Q3 Forecast', style: { fontWeight: 'bold', fontSize: '9pt', color: '#15803d' } }
            ],
            style: {
                backgroundColor: '#f0fdf4',
                outline: '1.5px solid #22c55e'
            }
        },
        {
            id: 'shape_kpi_arrow',
            type: 'UpArrow',
            left: 204,
            top: 66,
            width: 20,
            height: 24,
            style: {
                backgroundColor: '#16a34a',
                outline: '1px solid #15803d'
            }
        },
        {
            id: 'shape_kpi_readiness',
            type: 'RoundRect',
            left: 250,
            top: 52,
            width: 225,
            height: 62,
            text: '92% Launch Readiness\n3 of 4 Gates Approved',
            richText: [
                { text: '92% Launch Readiness\n', style: { fontWeight: 'bold', fontSize: '11.5pt', color: '#0f3d68' } },
                { text: '3 of 4 Gates Approved', style: { fontSize: '9pt', color: '#1d4ed8' } }
            ],
            style: {
                backgroundColor: '#eff6ff',
                outline: '1.5px solid #3b82f6'
            }
        },
        {
            id: 'shape_kpi_star',
            type: 'Star5',
            left: 440,
            top: 64,
            width: 24,
            height: 24,
            style: {
                backgroundColor: '#f59e0b',
                outline: '1px solid #d97706'
            }
        },
        // --- 2. GO-TO-MARKET STAGE PIPELINE ---
        {
            id: 'shape_stage_header',
            type: 'Chevron',
            left: 70,
            top: 124,
            width: 230,
            height: 42,
            text: 'GTM PIPELINE',
            style: {
                backgroundColor: '#0f3d68',
                outline: '1px solid #0a2947',
                color: '#ffffff',
                fontWeight: 'bold',
                fontSize: '9.5pt'
            }
        },
        {
            id: 'shape_gate_1',
            type: 'RoundRect',
            left: 70,
            top: 176,
            width: 230,
            height: 34,
            text: '1. Market & Beta Validation',
            style: {
                backgroundColor: '#1f8a85',
                outline: '1px solid #176965',
                color: '#ffffff',
                fontWeight: 'bold',
                fontSize: '9.5pt'
            }
        },
        {
            id: 'shape_flow_down_1',
            type: 'DownArrow',
            left: 177,
            top: 212,
            width: 16,
            height: 16,
            style: { backgroundColor: '#1e3a5f', outline: '1px solid #1e3a5f' }
        },
        {
            id: 'shape_gate_2',
            type: 'RoundRect',
            left: 70,
            top: 230,
            width: 230,
            height: 34,
            text: '2. Sales Enablement',
            style: {
                backgroundColor: '#2589d8',
                outline: '1px solid #1d70b8',
                color: '#ffffff',
                fontWeight: 'bold',
                fontSize: '9.5pt'
            }
        },
        {
            id: 'shape_flow_down_2',
            type: 'DownArrow',
            left: 177,
            top: 266,
            width: 16,
            height: 16,
            style: { backgroundColor: '#1e3a5f', outline: '1px solid #1e3a5f' }
        },
        {
            id: 'shape_gate_decision',
            type: 'Diamond',
            left: 65,
            top: 284,
            width: 240,
            height: 76,
            text: 'Security & Legal OK?',
            style: {
                backgroundColor: '#fde68a',
                outline: '2px solid #d97706',
                color: '#1e293b',
                fontWeight: 'bold',
                fontSize: '9.5pt'
            }
        },
        // "Rework" Feedback Loop
        {
            id: 'shape_hold_arrow',
            type: 'LeftArrow',
            left: 308,
            top: 239,
            width: 72,
            height: 16,
            style: {
                backgroundColor: '#d97706',
                outline: '1px solid #b45309'
            }
        },
        {
            id: 'shape_hold_label',
            type: 'Rect',
            isTextBox: true,
            left: 320,
            top: 218,
            width: 65,
            height: 20,
            text: 'Rework',
            style: {
                backgroundColor: 'transparent',
                outline: '0px solid transparent',
                color: '#b45309',
                fontWeight: 'bold',
                fontSize: '9pt'
            }
        },
        // "Approved" Path
        {
            id: 'shape_flow_down_3',
            type: 'DownArrow',
            left: 177,
            top: 362,
            width: 16,
            height: 18,
            style: { backgroundColor: '#1e3a5f', outline: '1px solid #1e3a5f' }
        },
        {
            id: 'shape_approved_label',
            type: 'Rect',
            isTextBox: true,
            left: 196,
            top: 360,
            width: 72,
            height: 20,
            text: 'Approved',
            style: {
                backgroundColor: 'transparent',
                outline: '0px solid transparent',
                color: '#1e3a5f',
                fontWeight: 'bold',
                fontSize: '9pt'
            }
        },
        {
            id: 'shape_gate_launch',
            type: 'RoundRect',
            left: 80,
            top: 382,
            width: 210,
            height: 34,
            text: '3. Global GA Launch',
            style: {
                backgroundColor: '#379c5a',
                outline: '1px solid #2b7a46',
                color: '#ffffff',
                fontWeight: 'bold',
                fontSize: '10pt'
            }
        },
        // --- 3. DATA CALLOUT ANNOTATING RIGHT-SIDE TABLE (Points directly to PR & Press Kit - Row 15) ---
        {
            id: 'shape_table_callout',
            type: 'RightArrowCallout',
            left: 325,
            top: 308,
            width: 245,
            height: 60,
            text: 'Priority Action:\nFinalize PR & press kit by Fri',
            richText: [
                { text: 'Priority Action:\n', style: { fontWeight: 'bold', fontSize: '9.5pt', color: '#991b1b' } },
                { text: 'Finalize PR & press kit by Fri', style: { fontSize: '9pt', color: '#1e293b' } }
            ],
            style: {
                backgroundColor: '#fef2f2',
                outline: '1.5px solid #ef4444'
            }
        },
        // --- 4. BOTTOM RIGHT: EXECUTIVE SUMMARY & LEGEND ---
        {
            id: 'shape_exec_note',
            type: 'Snip1Rect',
            left: 580,
            top: 370,
            width: 495,
            height: 90,
            text: 'Executive Launch Note\n• All core engineering deliverables signed off ahead of schedule.\n• Paid social & partner webinars scheduled for T-minus 48 hours.',
            richText: [
                { text: 'Executive Launch Note\n', style: { fontWeight: 'bold', fontSize: '10pt', color: '#0f3d68' } },
                { text: '• All core engineering deliverables signed off ahead of schedule.\n• Paid social & partner webinars scheduled for T-minus 48 hours.', style: { fontSize: '9pt', color: '#1e293b' } }
            ],
            style: {
                backgroundColor: '#f0f9ff',
                outline: '1px solid #0284c7'
            }
        },
        // Legend
        {
            id: 'shape_leg_1',
            type: 'RoundRect',
            left: 585,
            top: 472,
            width: 40,
            height: 15,
            style: { backgroundColor: '#2589d8', outline: '1px solid #1d70b8' }
        },
        {
            id: 'shape_leg_1_lbl',
            type: 'Rect',
            isTextBox: true,
            left: 632,
            top: 469,
            width: 85,
            height: 20,
            text: 'Workstream',
            style: { backgroundColor: 'transparent', outline: '0px solid transparent', color: '#1e293b', fontSize: '9pt' }
        },
        {
            id: 'shape_leg_2',
            type: 'Diamond',
            left: 728,
            top: 468,
            width: 32,
            height: 22,
            style: { backgroundColor: '#fde68a', outline: '1.5px solid #d97706' }
        },
        {
            id: 'shape_leg_2_lbl',
            type: 'Rect',
            isTextBox: true,
            left: 766,
            top: 469,
            width: 80,
            height: 20,
            text: 'Stage Gate',
            style: { backgroundColor: 'transparent', outline: '0px solid transparent', color: '#1e293b', fontSize: '9pt' }
        },
        {
            id: 'shape_leg_3',
            type: 'RoundRect',
            left: 856,
            top: 472,
            width: 40,
            height: 15,
            style: { backgroundColor: '#379c5a', outline: '1px solid #2b7a46' }
        },
        {
            id: 'shape_leg_3_lbl',
            type: 'Rect',
            isTextBox: true,
            left: 904,
            top: 469,
            width: 90,
            height: 20,
            text: 'Go-Live',
            style: { backgroundColor: 'transparent', outline: '0px solid transparent', color: '#1e293b', fontSize: '9pt' }
        }
    ];
    const sheets: SheetModel[] = [{
            name: 'Product Launch',
            rowCount: 40,
            colCount: 18,
            columns: [
                { width: 85 },
                { width: 85 },
                { width: 85 },
                { width: 85 },
                { width: 85 },
                { width: 75 },
                { width: 75 },
                { width: 25 },
                { width: 135 },
                { width: 115 },
                { width: 85 },
                { width: 85 },
                { width: 75 },
                { width: 75 } // N
            ],
            rows: [
                {
                    index: 0,
                    height: 26,
                    cells: [{ index: 0, value: 'PRODUCT LAUNCH COMMAND CENTER', colSpan: 14 }]
                },
                {
                    index: 1,
                    height: 20,
                    cells: [{ index: 0, value: 'v4.0 Enterprise Release  •  Go-To-Market & Readiness Plan', colSpan: 14 }]
                },
                { index: 2, height: 12 },
                // Launch Overview Table (Rows 4-7)
                {
                    index: 3,
                    height: 22,
                    cells: [{ index: 8, value: 'LAUNCH OVERVIEW', colSpan: 6 }]
                },
                {
                    index: 4,
                    height: 20,
                    cells: [
                        { index: 8, value: 'Release', colSpan: 2 },
                        { index: 10, value: 'Enterprise Suite v4.0', colSpan: 4 }
                    ]
                },
                {
                    index: 5,
                    height: 20,
                    cells: [
                        { index: 8, value: 'Launch Lead', colSpan: 2 },
                        { index: 10, value: 'Product Marketing', colSpan: 4 }
                    ]
                },
                {
                    index: 6,
                    height: 20,
                    cells: [
                        { index: 8, value: 'Target Date', colSpan: 2 },
                        { index: 10, formula: '=TODAY()+30', format: 'mmm dd, yyyy', colSpan: 2 },
                        { index: 12, formula: '=IF(COUNTIF(M13:M16,"Complete")=4,"Ready for GA","On Track")', colSpan: 2 }
                    ]
                },
                { index: 7, height: 12 },
                // GTM Readiness Tracker (Rows 11-16)
                {
                    index: 10,
                    height: 22,
                    cells: [{ index: 8, value: 'GTM READINESS TRACKER', colSpan: 6 }]
                },
                {
                    index: 11,
                    height: 20,
                    cells: [
                        { index: 8, value: 'Workstream', colSpan: 2 },
                        { index: 10, value: 'Owner', colSpan: 2 },
                        { index: 12, value: 'Status', colSpan: 2 }
                    ]
                },
                {
                    index: 12,
                    height: 20,
                    cells: [
                        { index: 8, value: 'Product & Beta', colSpan: 2 },
                        { index: 10, value: 'Engineering', colSpan: 2 },
                        { index: 12, formula: '=IF(TODAY()-10<TODAY(),"Complete","In Progress")', colSpan: 2 }
                    ]
                },
                {
                    index: 13,
                    height: 20,
                    cells: [
                        { index: 8, value: 'Pricing & Packaging', colSpan: 2 },
                        { index: 10, value: 'Strategy', colSpan: 2 },
                        { index: 12, formula: '=IF(TODAY()-5<TODAY(),"Complete","In Progress")', colSpan: 2 }
                    ]
                },
                {
                    index: 14,
                    height: 20,
                    cells: [
                        { index: 8, value: 'PR & Press Kit', colSpan: 2 },
                        { index: 10, value: 'Comms', colSpan: 2 },
                        { index: 12, formula: '=IF(TODAY()+3>TODAY(),"In Review","Complete")', colSpan: 2 }
                    ]
                },
                {
                    index: 15,
                    height: 20,
                    cells: [
                        { index: 8, value: 'Customer Webinars', colSpan: 2 },
                        { index: 10, value: 'Field Mktg', colSpan: 2 },
                        { index: 12, formula: '=IF(TODAY()+15>TODAY(),"Scheduled","Complete")', colSpan: 2 }
                    ]
                }
            ]
        }];
    function onCreated() {
        // 1. Main Title Banner (A1:N2)
        spreadsheet.cellFormat({
            backgroundColor: '#266EAD',
            color: '#ffffff',
            fontWeight: 'bold',
            fontSize: '15pt',
            textAlign: 'center',
            verticalAlign: 'bottom'
        }, 'A1:N1');
        spreadsheet.cellFormat({
            backgroundColor: '#266EAD',
            color: '#dbeafe',
            fontSize: '10pt',
            textAlign: 'center',
            verticalAlign: 'top'
        }, 'A2:N2');
        // 2. Launch Overview Table Styling (I4:N7)
        spreadsheet.cellFormat({
            backgroundColor: '#266EAD',
            color: '#ffffff',
            fontWeight: 'bold',
            fontSize: '9.5pt',
            textAlign: 'left',
            verticalAlign: 'middle'
        }, 'I4:N4');
        spreadsheet.cellFormat({
            backgroundColor: '#f1f5f9',
            color: '#0f294a',
            fontWeight: 'bold',
            fontSize: '9.5pt'
        }, 'I5:J7');
        spreadsheet.cellFormat({
            backgroundColor: '#ffffff',
            color: '#1e293b',
            fontSize: '9.5pt'
        }, 'K5:N7');
        spreadsheet.cellFormat({
            backgroundColor: '#dcfce7',
            color: '#166534',
            fontWeight: 'bold',
            textAlign: 'left'
        }, 'K7:N7');
        spreadsheet.setBorder({ border: '1px solid #cbd5e1' }, 'I4:N7', 'Horizontal');
        spreadsheet.setBorder({ border: '1px solid #cbd5e1' }, 'I4:N7', 'Outer');
        // 3. GTM Readiness Tracker Styling (I11:N16)
        spreadsheet.cellFormat({
            backgroundColor: '#266EAD',
            color: '#ffffff',
            fontWeight: 'bold',
            fontSize: '9.5pt',
            textAlign: 'left',
            verticalAlign: 'middle'
        }, 'I11:N11');
        spreadsheet.cellFormat({
            backgroundColor: '#e2e8f0',
            color: '#0f294a',
            fontWeight: 'bold',
            fontSize: '9.5pt'
        }, 'I12:N12');
        spreadsheet.cellFormat({
            backgroundColor: '#f8fafc',
            color: '#1e293b',
            fontSize: '9.5pt'
        }, 'I13:L16');
        // Status badges
        spreadsheet.cellFormat({ backgroundColor: '#dcfce7', color: '#166534', fontWeight: 'bold', textAlign: 'center' }, 'M13:N14');
        spreadsheet.cellFormat({ backgroundColor: '#fee2e2', color: '#991b1b', fontWeight: 'bold', textAlign: 'center' }, 'M15:N15');
        spreadsheet.cellFormat({ backgroundColor: '#dbeafe', color: '#1e40af', fontWeight: 'bold', textAlign: 'center' }, 'M16:N16');
        spreadsheet.setBorder({ border: '1px solid #cbd5e1' }, 'I11:N16', 'Horizontal');
        spreadsheet.setBorder({ border: '1px solid #cbd5e1' }, 'I11:N16', 'Vertical');
        spreadsheet.setBorder({ border: '1px solid #cbd5e1' }, 'I11:N16', 'Outer');
        // 4. Insert all shapes cleanly via public API
        spreadsheet.insertShape(launchShapes);
    }
    return (<div className='control-pane'>
            <div className='control-section spreadsheet-control'>
                <SpreadsheetComponent ref={(ssObj) => { spreadsheet = ssObj as SpreadsheetComponent; }} sheets={sheets} created={onCreated}>
                </SpreadsheetComponent>
                </div>
            </div>);
}
export default Shape;

const root = createRoot(document.getElementById('root')!);
root.render(<Shape />);
