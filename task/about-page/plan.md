- Status: In progress
- Owner: Codex
- Updated: 2027-01-01
- Next action: メール表示を削除し、見出しサイズとブロック余白を調整する
- Blocker: なし

# Plan

## Order of work
- [x] 既存プロフィールデータとレイアウトを確認する。
- [x] `/about` のプロフィールページを追加する。
- [x] Home と About のナビゲーションをつなぐ。About は両ページに常時表示し、サイト名から Home に戻れる。
- [x] About を仕切り線なしの縦並びにし、リンク箇所のみアクセント色にする。
- [x] メールアドレスを表示対象から外し、見出しを本文サイズに変更して余白で区分する。
- [x] 参考スクリーンショットに合わせ、プロフィール下と一覧行・セクション間の余白を縮める。
- [x] 変更差分を確認する。build は実行しない（ユーザー希望）。

## Files
- `src/app/about/page.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`

## Proof
- `curl http://localhost:3000/about`: HTTP 200。
- build は実行していない（ユーザー希望）。
