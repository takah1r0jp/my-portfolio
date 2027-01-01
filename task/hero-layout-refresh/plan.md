- Status: Verified
- Owner: Codex
- Updated: 2027-01-01
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

# Plan

## Order of work
- [x] Intent／Spec と既存構成の整合を確認する（この task 文書と page.tsx / globals.css）。
- [x] Hero キャッチコピーを外し、名前を一行・縮小・姓と名の間隔ありにする（page.tsx、globals.css）。
- [x] 共通の左右余白トークンを主要領域に適用する（globals.css）。初期値から約1.5倍に拡大。
- [x] 書籍表紙を縮小して中央配置する（globals.css）。
- [x] 1ページ8冊にし、表紙領域の縦寸法を縮める（BookShelf.tsx、globals.css）。
- [x] `npm run build` を実行し結果を記録する（Booksの8冊／表紙レイアウト変更後も成功）。

## Files
- `src/app/page.tsx`
- `src/app/globals.css`
- `task/hero-layout-refresh/intent.md`
- `task/hero-layout-refresh/spec.md`
- `task/hero-layout-refresh/plan.md`

## Proof and completion criteria
- `npm run build`: Books の8冊／表紙レイアウト変更後も成功。コンパイル、型チェック、静的ページ生成まで完了。
- デスクトップ／モバイルのブラウザー表示確認: 未実施（このターンでブラウザー画面を利用できなかった）。CSSは共通のレスポンシブ余白と縮小可能な名前サイズを使用。
