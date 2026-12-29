# 黒テーマへの統一 Plan

- Status: Verified
- Owner: Codex
- Updated: 2026-12-30
- Next action: 必要に応じてブラウザー表示を確認する
- Blocker: なし

- [x] `src/app/page.tsx` と `src/app/globals.css` から切り替えを削除し、`src/components/ThemeToggle.tsx` を削除する。
- [x] 保存済みテーマに依存しないコードを確認し、lint と build を実行する。
- [ ] デスクトップとモバイルの画面表示を確認する。ブラウザー接続が利用できず未実施。

保存済み設定は不要になるが、他の用途を持つ可能性のある localStorage には手を加えない。既存の黒色は維持する。

Proof: `npm run lint` と `npm run build` は成功。テーマ復元コードと白テーマ CSS を削除した。ブラウザー接続先が利用できないため、画面幅ごとの目視確認は未実施。
