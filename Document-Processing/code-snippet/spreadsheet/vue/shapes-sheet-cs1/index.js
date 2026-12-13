
import Vue from "vue";
import { SpreadsheetPlugin } from "@syncfusion/ej2-vue-spreadsheet";
import { projectData } from './data.js';
Vue.use(SpreadsheetPlugin);

new Vue({
	el: '#app',
	template: `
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
`,

  data: () => {
    return {
      dataSource: projectData,
      shapes: [
        {
          id: 'status_on_track',
          type: 'RoundRect',
          address: 'F2',
          width: 200,
          height: 60,
          text: 'Overall status: On track',
          style: { backgroundColor: '#2E7D32', outline: '2px solid #1B5E20', color: '#FFFFFF', fontSize: '13pt', fontWeight: 'bold' }
        }
      ]
    }
  },
  methods: {
    created: function () {
      this.$refs.spreadsheet.cellFormat({ backgroundColor: '#1F4E79', color: '#FFFFFF', fontWeight: 'bold' }, 'A1:D1');
    },
    addRiskFlag: function () {
      this.$refs.spreadsheet.insertShape([{
        id: 'risk_flag',
        type: 'Diamond',
        address: 'F6',
        width: 200,
        height: 90,
        text: 'Risk: vendor delay',
        style: { backgroundColor: '#FFF2CC', outline: '2px dashed #BF8F00', color: '#7F6000', fontSize: '12pt', fontWeight: 'bold' }
      }]);
    },
    removeRiskFlag: function () {
      this.$refs.spreadsheet.deleteShape('risk_flag');
    }
  }

});
