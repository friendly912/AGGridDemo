# 工程管理データグリッド（試作①）

Supabase (PostgreSQL) 上のデータを React + AG Grid で表示する最小プロトタイプです。
ヘッダー右の「表示テーブル」ドロップダウンで、複数テーブルの切り替え表示を確認できます。

## セットアップ

```bash
npm install
cp .env.example .env
# .env に Supabase の Project URL / anon (publishable) key を設定
npm run dev
```

## Supabase側の準備

デモ用テーブルとダミーデータを投入するSQLを用意しています。Supabaseダッシュボードの **SQL Editor** で、以下を順番に実行してください。

1. `supabase/seed_demo.sql` — 工程実績一覧（`process_demo`, 42列 / 3,000行）
2. `supabase/seed_demo_extra_tables.sql` — 受注一覧（`orders_demo`）・在庫一覧（`inventory_demo`）

いずれも anon ロールに対して読み取り専用（SELECT）のRLSポリシーを付与します。

## 構成

- `src/lib/supabaseClient.ts` — Supabaseクライアント初期化
- `src/lib/tables.ts` — ドロップダウンに表示するテーブル一覧の定義
- `src/lib/columns.ts` — `process_demo` の固定カラム定義（日本語ラベル付き）
- `src/components/GridExplorer.tsx` — テーブル選択 + AG Gridでの表示

`process_demo` は列定義を手動で用意していますが、それ以外のテーブルは取得した行のキーから列を自動生成しています。これは、段階②で予定している「メタデータ駆動の列生成」の簡易プレビューです。

## スコープ範囲（このリポジトリで実装済み）

- Supabaseからのデータ取得 → AG Gridでの表示
- 複数テーブルの切り替え表示
- 列固定（ソート・フィルタなし）

ソート・フィルタ、列可変対応（150列規模）、1万行規模のパフォーマンス対応、セル編集は次段階（②③）のスコープです。
