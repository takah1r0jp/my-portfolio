# ダークテーマとBooks表記 Plan

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Order of work

- [x] テーマ保存処理と本棚ラベルの配置を確認する。Proof: `ThemeToggle.tsx` がlocalStorageのdarkのみ復元し、初期値はlight。ラベルは `src/data/content.ts` にある。
- [x] CSSの初期色をdarkにし、保存値を反映するロジックを更新する。Proof: `ThemeToggle.tsx` はdarkを初期値とし、light保存値を復元。root CSSはdarkを標準色にした。
- [x] 日本語・英語のナビと見出しをBooksに統一する。Proof: `src/data/content.ts` の各navigation/titleがBooks。
- [x] Playwrightで保存なし・保存済みlightの表示とデスクトップ・モバイルを確認する。Proof: 保存なしはdark、light切替後reloadでlight復元。1440×900・390×844で横はみ出しなし。
- [x] test・lint・buildを実行する。Proof: `npm test` 6件成功、`npm run lint`成功、`npm run build`成功。
- [x] 変更をコミット・pushし、Vercel Productionの結果を確認する。Proof: `1d470d9 feat: default to dark theme and rename books section` を `origin/main` へpush。Vercel statusは `success`。

## Files that change

- `src/app/globals.css`: darkを標準テーマ、lightを明示テーマにする。
- `src/components/ThemeToggle.tsx`: 初期テーマとlocalStorage復元。
- `src/data/content.ts`: Booksラベル。
- `task/dark-theme-books/intent.md`, `spec.md`, `plan.md`。

## Risks

- ライトテーマを選択済みの人には初回HTML表示後にlightを反映するため、テーマ切替時の表示を確認する。

## Proof and completion criteria

- ブラウザーの保存状態を切り替え、初期テーマと永続化を確認する。
- test・lint・buildが成功し、Vercel Productionが最新pushを成功させる。
