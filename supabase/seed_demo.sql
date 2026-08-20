-- ============================================================
-- Datagrid demo: 工程管理ダミーテーブル作成 + シードデータ投入
-- Supabase の SQL Editor に貼り付けて実行してください。
-- 42列 x 3,000行 のダミーデータを生成します。
-- 既存の本番データには一切影響しません（このデモ専用テーブルです）。
-- ============================================================

create table if not exists public.process_demo (
  id                   bigint generated always as identity primary key,
  work_order_no        text,
  product_code         text,
  product_name         text,
  customer_code        text,
  customer_name        text,
  process_no           integer,
  process_name         text,
  work_center_code     text,
  work_center_name     text,
  line_no              text,
  machine_no           text,
  operator_code        text,
  operator_name        text,
  lot_no               text,
  planned_start_date   date,
  planned_end_date     date,
  actual_start_date    date,
  actual_end_date      date,
  planned_qty          integer,
  completed_qty        integer,
  defective_qty        integer,
  yield_rate           numeric(5,2),
  status               text,
  priority              text,
  unit                 text,
  setup_time_min       integer,
  cycle_time_sec       integer,
  standard_time_min    integer,
  actual_time_min      integer,
  delay_reason         text,
  material_code        text,
  material_name        text,
  supplier_code        text,
  supplier_name        text,
  warehouse_location   text,
  quality_check_result text,
  inspector_name       text,
  remarks              text,
  edi_reference_no     text,
  edi_received_at      timestamptz,
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now()
);

-- 開発用途の読み取り専用デモ: RLSを有効化しanonキーにはSELECTのみ許可
alter table public.process_demo enable row level security;

drop policy if exists "anon can read process_demo" on public.process_demo;
create policy "anon can read process_demo"
  on public.process_demo
  for select
  to anon
  using (true);

-- 既存データをクリアして作り直す場合はコメントアウトを外す
-- truncate table public.process_demo restart identity;

insert into public.process_demo (
  work_order_no, product_code, product_name, customer_code, customer_name,
  process_no, process_name, work_center_code, work_center_name, line_no,
  machine_no, operator_code, operator_name, lot_no,
  planned_start_date, planned_end_date, actual_start_date, actual_end_date,
  planned_qty, completed_qty, defective_qty, yield_rate,
  status, priority, unit,
  setup_time_min, cycle_time_sec, standard_time_min, actual_time_min,
  delay_reason, material_code, material_name, supplier_code, supplier_name,
  warehouse_location, quality_check_result, inspector_name, remarks,
  edi_reference_no, edi_received_at
)
select
  'WO-' || to_char(now(), 'YYYY') || '-' || lpad(g::text, 6, '0'),
  'PRD-' || lpad((1000 + (g % 500))::text, 4, '0'),
  (array['精密シャフトA','ギアボックスB','ハウジングC','バルブユニットD','センサーモジュールE'])[1 + (g % 5)],
  'CUST-' || lpad((g % 80)::text, 3, '0'),
  (array['東海精機株式会社','北陸オートパーツ','関西マニュファクチャリング','中部電装工業','山陽金属加工'])[1 + (g % 5)],
  1 + (g % 12),
  (array['切削','旋盤','溶接','塗装','組立','検査','洗浄','熱処理','研磨','梱包','出荷検品','最終検査'])[1 + (g % 12)],
  'WC-' || lpad((g % 20)::text, 2, '0'),
  (array['第1ライン','第2ライン','第3ライン','検査ライン','塗装ブース'])[1 + (g % 5)],
  'L' || (1 + (g % 6)),
  'MC-' || lpad((g % 40)::text, 3, '0'),
  'OP-' || lpad((g % 60)::text, 3, '0'),
  (array['佐藤 健','鈴木 大輔','高橋 美咲','田中 誠','伊藤 陽子','渡辺 拓也','山本 優子','中村 亮'])[1 + (g % 8)],
  'LOT-' || to_char(now() - (g || ' days')::interval, 'YYYYMMDD') || '-' || lpad((g % 999)::text, 3, '0'),
  (current_date - ((g % 60))::int),
  (current_date - ((g % 60) - 3)::int),
  case when g % 7 = 0 then null else (current_date - ((g % 60) - 1)::int) end,
  case when g % 5 = 0 then null else (current_date - ((g % 60) - 2)::int) end,
  100 + (g % 900),
  90 + (g % 850),
  (g % 15),
  round((95 + random() * 5)::numeric, 2),
  (array['計画','進行中','完了','遅延','保留'])[1 + (g % 5)],
  (array['高','中','低'])[1 + (g % 3)],
  (array['個','kg','m','本','箱'])[1 + (g % 5)],
  10 + (g % 30),
  20 + (g % 120),
  60 + (g % 180),
  55 + (g % 200),
  case when g % 5 = 0 then (array['資材遅延','機械故障','人員不足','品質不良再作業','仕様変更'])[1 + (g % 5)] else null end,
  'MAT-' || lpad((g % 300)::text, 4, '0'),
  (array['冷間圧延鋼板','アルミ合金A5052','ステンレスSUS304','樹脂ペレットPOM','真鍮棒材'])[1 + (g % 5)],
  'SUP-' || lpad((g % 40)::text, 3, '0'),
  (array['大和金属商事','三共マテリアル','東邦樹脂工業','丸信スチール','北星サプライ'])[1 + (g % 5)],
  (array['A-01-01','A-02-03','B-01-05','B-03-02','C-01-01'])[1 + (g % 5)],
  (array['合格','要確認','不合格','再検査中'])[1 + (g % 4)],
  (array['小林 千尋','加藤 直樹','吉田 沙織'])[1 + (g % 3)],
  case when g % 9 = 0 then '要注意: 前工程からの申し送りあり' else null end,
  'EDI-' || to_char(now() - (g || ' days')::interval, 'YYYYMMDD') || '-' || lpad(g::text, 5, '0'),
  now() - (g || ' hours')::interval
from generate_series(1, 3000) as g;
