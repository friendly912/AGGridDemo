import type { ColDef } from 'ag-grid-community';
import { processColumns } from './columns';

export type TableOption = {
  value: string;
  label: string;
  // Step 1 tables with known schemas keep a static, hand-labelled column
  // list. Tables without one fall back to columns generated from the
  // first returned row (see GridExplorer.tsx) — a small preview of the
  // metadata-driven column generation planned for Step 2.
  columns?: ColDef[];
};

export const tableOptions: TableOption[] = [
  { value: 'process_demo', label: '工程実績一覧', columns: processColumns },
  { value: 'orders_demo', label: '受注一覧' },
  { value: 'inventory_demo', label: '在庫一覧' },
];
