export const NUM_ROWS = 10_000;
export const NUM_DAYS = 150; // ~5 months
export const BASE_DATE = new Date();

export type Status = '計画' | '進行中' | '完了' | '遅延' | '保留';

export const STATUS_COLOR: Record<Status, string> = {
  計画: '#94a3b8',
  進行中: '#3b82f6',
  完了: '#22c55e',
  遅延: '#ef4444',
  保留: '#f59e0b',
};

const STATUSES: Status[] = ['計画', '進行中', '完了', '遅延', '保留'];
const PROCESS_NAMES = ['切削', '旋盤', '溶接', '塗装', '組立', '検査', '洗浄', '熱処理', '研磨', '梱包'];

export type GanttRow = {
  id: number;
  work_order_no: string;
  process_name: string;
  startCol: number;
  duration: number;
  status: Status;
  color: string;
};

export function generateGanttRows(): GanttRow[] {
  const rows: GanttRow[] = [];
  for (let i = 0; i < NUM_ROWS; i++) {
    const duration = 1 + (i % 5);
    const startCol = i % (NUM_DAYS - duration);
    const status = STATUSES[i % STATUSES.length];
    rows.push({
      id: i + 1,
      work_order_no: `WO-${(i + 1).toString().padStart(6, '0')}`,
      process_name: PROCESS_NAMES[i % PROCESS_NAMES.length],
      startCol,
      duration,
      status,
      color: STATUS_COLOR[status],
    });
  }
  return rows;
}

export function formatDateLabel(offset: number): string {
  const d = new Date(BASE_DATE);
  d.setDate(d.getDate() + offset);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export function isWeekend(offset: number): boolean {
  const d = new Date(BASE_DATE);
  d.setDate(d.getDate() + offset);
  const day = d.getDay();
  return day === 0 || day === 6;
}
