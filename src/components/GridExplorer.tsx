import { useEffect, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry, themeQuartz, type ColDef } from 'ag-grid-community';
import { supabase } from '../lib/supabaseClient';
import { defaultColDef } from '../lib/columns';
import { tableOptions } from '../lib/tables';
import './GridExplorer.css';

ModuleRegistry.registerModules([AllCommunityModule]);

const gridTheme = themeQuartz.withParams({
  accentColor: '#2563eb',
  borderColor: '#e2e8f0',
  borderRadius: 6,
  wrapperBorderRadius: 0,
  headerTextColor: '#475569',
  headerFontWeight: 600,
  headerFontSize: 12,
  fontFamily: 'inherit',
  cellFontFamily: 'inherit',
  rowHoverColor: '#eff6ff',
  oddRowBackgroundColor: '#fafbfc',
  spacing: 6,
});

type Row = Record<string, unknown>;

function toHeaderName(field: string): string {
  return field.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function columnsFromRow(row: Row): ColDef[] {
  return Object.keys(row).map((field) => ({ field, headerName: toHeaderName(field), width: 150 }));
}

export function GridExplorer() {
  const [selectedTable, setSelectedTable] = useState(tableOptions[0].value);
  const [rows, setRows] = useState<Row[]>([]);
  const [columnDefs, setColumnDefs] = useState<ColDef[]>(tableOptions[0].columns ?? []);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const table = tableOptions.find((t) => t.value === selectedTable);

    async function loadRows() {
      setStatus('loading');
      const { data, error } = await supabase.from(selectedTable).select('*').order('id');

      if (cancelled) return;

      if (error) {
        setErrorMessage(error.message);
        setStatus('error');
        return;
      }

      const nextRows = data ?? [];
      setRows(nextRows);
      setColumnDefs(table?.columns ?? (nextRows[0] ? columnsFromRow(nextRows[0]) : []));
      setStatus('ready');
    }

    loadRows();
    return () => {
      cancelled = true;
    };
  }, [selectedTable]);

  return (
    <div className="grid-card">
      <div className="grid-toolbar">
        <label htmlFor="table-select" className="grid-toolbar-label">
          表示テーブル
        </label>
        <select
          id="table-select"
          className="grid-select"
          value={selectedTable}
          onChange={(e) => setSelectedTable(e.target.value)}
        >
          {tableOptions.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <span className={`grid-row-count${status === 'loading' ? ' is-loading' : ''}`}>
          {status === 'loading' ? '読み込み中...' : `${rows.length.toLocaleString()} 件表示中`}
        </span>
      </div>
      <div className="grid-canvas">
        {status === 'error' ? (
          <div className="grid-error">
            <p>Supabaseからのデータ取得に失敗しました。</p>
            <p>
              対応するSQL(<code>supabase/seed_demo.sql</code> /{' '}
              <code>supabase/seed_demo_extra_tables.sql</code>)を SQL Editor で実行済みかご確認ください。
            </p>
            <pre>{errorMessage}</pre>
          </div>
        ) : (
          <AgGridReact
            theme={gridTheme}
            rowData={rows}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            loading={status === 'loading'}
            rowBuffer={20}
          />
        )}
      </div>
    </div>
  );
}
