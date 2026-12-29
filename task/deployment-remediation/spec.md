# Vercel デプロイ復旧 Spec

- Status: In progress
- Owner: Codex
- Updated: 2026-12-29
- Next action: 依存更新後のテスト・lint・buildを実行する
- Blocker: なし

## Requirements

- `next` を公式に修正済みの Next.js 15.5.31 へ更新する。
- `eslint-config-next` を同じ Next.js リリースへ揃える。
- `package-lock.json` を依存変更に合わせて更新する。
- 本棚、Hero、ページネーションの動作を保つ。
- ローカルの test・lint・build を通す。
- `main` を push し、Vercel Production デプロイの成功を確認する。

## Acceptance criteria

- インストール済み Next.js が 15.5.31 である。
- `npm test`、`npm run lint`、`npm run build` が成功する。
- Vercel が最新コミットを Production へデプロイし、GitHub status が success になる。

## Areas of concern

- Next.js 15.3.5 は Vercel が脆弱な依存として検出した。Next.js の公式セキュリティリリースは Next.js 15 の修正済みバージョンとして 15.5.31 を指定している。
- Next.js 15.5 への更新で `next lint` の廃止予定警告が出る可能性がある。今回の受入条件は lint が通ることとし、lint 設定移行は別作業にする。
