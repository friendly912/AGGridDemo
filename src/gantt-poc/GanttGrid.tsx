import { useMemo, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry, themeQuartz, type ColDef } from 'ag-grid-community';
import { generateGanttRows, formatDateLabel, isWeekend, NUM_DAYS, type GanttRow } from './ganttData';
import '../components/GridExplorer.css';

ModuleRegistry.registerModules([AllCommunityModule]);

const gridTheme = themeQuartz.withParams({
  accentColor: '#2563eb',
  borderColor: '#e2e8f0',
  headerTextColor: '#475569',
  headerFontWeight: 600,
  headerFontSize: 11,
  fontFamily: 'inherit',
  cellFontFamily: 'inherit',
  rowHoverColor: '#f8fafc',
  spacing: 4,
});

const pinnedColumns: ColDef<GanttRow>[] = [
  { field: 'work_order_no', headerName: '作業指示番号', width: 140, pinned: 'left' },
  { field: 'process_name', headerName: '工程名', width: 90, pinned: 'left' },
  { field: 'status', headerName: 'ステータス', width: 100, pinned: 'left' },
];

function buildDateColumns(): ColDef<GanttRow>[] {
  return Array.from({ length: NUM_DAYS }, (_, i) => ({
    colId: `d${i}`,
    headerName: formatDateLabel(i),
    width: 34,
    sortable: false,
    filter: false,
    resizable: false,
    valueGetter: (params) => (params.data?.startCol === i ? params.data.process_name : ''),
    colSpan: (params) => {
      const row = params.data;
      if (row && row.startCol === i) return Math.min(row.duration, NUM_DAYS - i);
      return 1;
    },
    cellStyle: (params) => {
      const row = params.data;
      const isBar = row && row.startCol === i;
      return {
        backgroundColor: isBar ? row.color : isWeekend(i) ? '#f8fafc' : '#ffffff',
        color: isBar ? '#fff' : '#0f172a',
        fontSize: '11px',
        fontWeight: isBar ? '600' : '400',
        borderRadius: isBar ? '4px' : '0px',
        display: 'flex',
        alignItems: 'center',
        paddingLeft: isBar ? '6px' : '0px',
      };
    },
  }));
}

export function GanttGrid() {
  const [rows] = useState<GanttRow[]>(() => generateGanttRows());
  const columnDefs = useMemo<ColDef<GanttRow>[]>(() => [...pinnedColumns, ...buildDateColumns()], []);
  const [renderMs, setRenderMs] = useState<number | null>(null);
  const [t0] = useState(() => performance.now());

  return (
    <div className="grid-card">
      <div className="grid-toolbar">
        <span className="grid-toolbar-label">④ ガントチャート表示(技術検証PoC・表示専用)</span>
        <span className="grid-row-count">
          {rows.length.toLocaleString()} 行 × {NUM_DAYS} 日
          {renderMs !== null ? ` ・初回描画 ${renderMs.toFixed(0)}ms` : ''}
        </span>
      </div>
      <div className="grid-canvas">
        <AgGridReact
          theme={gridTheme}
          rowData={rows}
          columnDefs={columnDefs}
          rowHeight={26}
          headerHeight={32}
          rowBuffer={20}
          onFirstDataRendered={() => setRenderMs(performance.now() - t0)}
        />
      </div>
    </div>
  );
}
