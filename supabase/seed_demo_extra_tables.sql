-- ============================================================
-- Datagrid demo: テーブル切り替えデモ用の追加テーブル
-- Supabase の SQL Editor に貼り付けて実行してください。
-- supabase/seed_demo.sql (process_demo) の実行後に実行することを想定しています。
-- ============================================================

-- ---------- 受注一覧 ----------
create table if not exists public.orders_demo (
  id                bigint generated always as identity primary key,
  order_no          text,
  order_date        date,
  customer_code     text,
  customer_name     text,
  product_code      text,
  product_name      text,
  order_qty         integer,
  unit_price        numeric(10,2),
  amount            numeric(12,2),
  currency          text,
  delivery_date     date,
  delivery_status   text,
  shipping_method   text,
  shipping_address  text,
  sales_rep         text,
  order_status      text,
  payment_terms     text,
  po_reference      text,
  edi_reference_no  text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

alter table public.orders_demo enable row level security;
drop policy if exists "anon can read orders_demo" on public.orders_demo;
create policy "anon can read orders_demo" on public.orders_demo for select to anon using (true);

insert into public.orders_demo (
  order_no, order_date, customer_code, customer_name, product_code, product_name,
  order_qty, unit_price, amount, currency, delivery_date, delivery_status,
  shipping_method, shipping_address, sales_rep, order_status, payment_terms,
  po_reference, edi_reference_no
)
select
  'ORD-' || to_char(now(), 'YYYY') || '-' || lpad(g::text, 6, '0'),
  current_date - (g % 90),
  'CUST-' || lpad((g % 80)::text, 3, '0'),
  (array['東海精機株式会社','北陸オートパーツ','関西マニュファクチャリング','中部電装工業','山陽金属加工'])[1 + (g % 5)],
  'PRD-' || lpad((1000 + (g % 500))::text, 4, '0'),
  (array['精密シャフトA','ギアボックスB','ハウジングC','バルブユニットD','センサーモジュールE'])[1 + (g % 5)],
  10 + (g % 500),
  round((500 + random() * 4500)::numeric, 2),
  round(((10 + (g % 500)) * (500 + random() * 4500))::numeric, 2),
  'JPY',
  current_date + (g % 45),
  (array['未出荷','一部出荷','出荷完了','遅延'])[1 + (g % 4)],
  (array['トラック便','宅配便','自社便'])[1 + (g % 3)],
  (array['愛知県豊田市','静岡県浜松市','大阪府東大阪市','石川県金沢市','広島県福山市'])[1 + (g % 5)],
  (array['山田 太郎','斎藤 恵子','中島 和也'])[1 + (g % 3)],
  (array['見積中','受注確定','製造中','出荷済','完了'])[1 + (g % 5)],
  (array['月末締め翌月払い','納品後30日','前払い'])[1 + (g % 3)],
  'PO-' || lpad((g % 9000)::text, 5, '0'),
  'EDI-ORD-' || to_char(now() - (g || ' days')::interval, 'YYYYMMDD') || '-' || lpad(g::text, 5, '0')
from generate_series(1, 1500) as g;

-- ---------- 在庫一覧 ----------
create table if not exists public.inventory_demo (
  id                   bigint generated always as identity primary key,
  item_code            text,
  item_name            text,
  warehouse_code       text,
  warehouse_name       text,
  location_bin         text,
  lot_no               text,
  quantity_on_hand     integer,
  quantity_reserved    integer,
  quantity_available   integer,
  unit                 text,
  reorder_point        integer,
  safety_stock         integer,
  last_count_date      date,
  last_received_date   date,
  last_shipped_date    date,
  supplier_code        text,
  supplier_name        text,
  unit_cost            numeric(10,2),
  status               text,
  updated_at           timestamptz not null default now()
);

alter table public.inventory_demo enable row level security;
drop policy if exists "anon can read inventory_demo" on public.inventory_demo;
create policy "anon can read inventory_demo" on public.inventory_demo for select to anon using (true);

insert into public.inventory_demo (
  item_code, item_name, warehouse_code, warehouse_name, location_bin, lot_no,
  quantity_on_hand, quantity_reserved, quantity_available, unit,
  reorder_point, safety_stock, last_count_date, last_received_date, last_shipped_date,
  supplier_code, supplier_name, unit_cost, status
)
select
  'MAT-' || lpad((g % 300)::text, 4, '0'),
  (array['冷間圧延鋼板','アルミ合金A5052','ステンレスSUS304','樹脂ペレットPOM','真鍮棒材'])[1 + (g % 5)],
  'WH-' || lpad((g % 6)::text, 2, '0'),
  (array['第1倉庫','第2倉庫','外部倉庫A','外部倉庫B'])[1 + (g % 4)],
  (array['A-01-01','A-02-03','B-01-05','B-03-02','C-01-01'])[1 + (g % 5)],
  'LOT-' || to_char(now() - (g || ' days')::interval, 'YYYYMMDD') || '-' || lpad((g % 999)::text, 3, '0'),
  50 + (g % 5000),
  (g % 400),
  greatest(0, (50 + (g % 5000)) - (g % 400)),
  (array['kg','個','m','本','箱'])[1 + (g % 5)],
  100 + (g % 500),
  50 + (g % 300),
  current_date - (g % 30),
  current_date - (g % 14),
  current_date - (g % 7),
  'SUP-' || lpad((g % 40)::text, 3, '0'),
  (array['大和金属商事','三共マテリアル','東邦樹脂工業','丸信スチール','北星サプライ'])[1 + (g % 5)],
  round((80 + random() * 920)::numeric, 2),
  (array['正常','不足','過剰','要発注'])[1 + (g % 4)]
from generate_series(1, 1200) as g;
