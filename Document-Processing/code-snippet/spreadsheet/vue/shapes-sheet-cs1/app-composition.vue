<template>
    <div>
        <button class="e-btn" @click="addRiskFlag" style="margin-right: 8px">Add Risk Flag</button>
        <button class="e-btn" @click="removeRiskFlag">Remove Risk Flag</button>
        <ejs-spreadsheet ref="spreadsheet" :created="created" :height=515>
            <e-sheets>
                <e-sheet name="Project Tracker" :shapes="shapes">
                    <e-ranges>
                        <e-range :dataSource="dataSource"></e-range>
                    </e-ranges>
                    <e-columns>
                        <e-column :width=180></e-column>
                        <e-column :width=110></e-column>
                        <e-column :width=110></e-column>
                        <e-column :width=110></e-column>
                    </e-columns>
                </e-sheet>
            </e-sheets>
        </ejs-spreadsheet>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import { SpreadsheetComponent as EjsSpreadsheet, ColumnsDirective as EColumns, ColumnDirective as EColumn, RangesDirective as ERanges, RangeDirective as ERange, SheetsDirective as ESheets, SheetDirective as ESheet } from "@syncfusion/ej2-vue-spreadsheet";
import { projectData } from './data.js';

const dataSource = projectData;
const spreadsheet = ref(null);

// Shapes defined in the sheet model are rendered when the sheet loads.
const shapes = [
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

const created = function () {
    spreadsheet.value.cellFormat({ backgroundColor: '#1F4E79', color: '#FFFFFF', fontWeight: 'bold' }, 'A1:D1');
}

// Insert a shape with the insertShape method.
const addRiskFlag = function () {
    spreadsheet.value.insertShape([{
        id: 'risk_flag',
        type: 'Diamond',
        address: 'F6',
        width: 200,
        height: 90,
        text: 'Risk: vendor delay',
        style: { backgroundColor: '#FFF2CC', outline: '2px dashed #BF8F00', color: '#7F6000', fontSize: '12pt', fontWeight: 'bold' }
    }]);
}

// Delete a shape by its id.
const removeRiskFlag = function () {
    spreadsheet.value.deleteShape('risk_flag');
}
</script>
<style>
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/spreadsheet/index.css';
</style>
