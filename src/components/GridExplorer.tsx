import { useEffect, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry, themeQuartz, type ColDef } from 'ag-grid-community';
import { supabase } from '../lib/supabaseClient';
import { defaultColDef } from '../lib/columns';
import { tableOptions } from '../lib/tables';

ModuleRegistry.registerModules([AllCommunityModule]);

type Row = Record<string, unknown>;

function columnsFromRow(row: Row): ColDef[] {
  return Object.keys(row).map((field) => ({ field, width: 150 }));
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
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 16px',
          fontSize: 14,
          color: '#374151',
        }}
      >
        <label htmlFor="table-select">表示テーブル:</label>
        <select
          id="table-select"
          value={selectedTable}
          onChange={(e) => setSelectedTable(e.target.value)}
        >
          {tableOptions.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <span>{status === 'loading' ? '読み込み中...' : `${rows.length.toLocaleString()} 件表示中`}</span>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        {status === 'error' ? (
          <div style={{ padding: 24, color: '#b91c1c' }}>
            <p>Supabaseからのデータ取得に失敗しました。</p>
            <p>
              対応するSQL(<code>supabase/seed_demo.sql</code> /{' '}
              <code>supabase/seed_demo_extra_tables.sql</code>)を SQL Editor で実行済みかご確認ください。
            </p>
            <pre>{errorMessage}</pre>
          </div>
        ) : (
          <AgGridReact
            theme={themeQuartz}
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
