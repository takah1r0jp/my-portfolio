# 読書記録ポートフォリオの Plan

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 書影画像や追加の感想が揃ったら書籍データを更新する
- Blocker: なし（未提供の書影は未登録表示）

## Order of work

- [x] 新規タスク `task/reading-portfolio/` を作り、Intent／Spec／Plan を記録する。Proof: 3 文書を作成し、依頼内容と初期受入条件を記録した。
- [x] 書籍データ型と、提供された2冊の概要・感想を記録する。Proof: `src/data/books.ts` に登録し、書誌情報を各出版社のページで照合した。
- [x] 追加で共有された読了本と読書中の本をジャンル付きで登録する。Proof: `src/data/books.ts` に読了27冊、読書中5件を登録し、概要・感想を任意項目にした。
- [x] 現行トップページの内容を棚卸しし、削除・追加する表示内容を Spec に整理する。Proof: Spec の Content changes と Book grid and labels に反映した。
- [x] 維持する範囲をヘッダーとヒーローに定め、ヒーロー以下の現行情報を一旦外す方針を Spec に反映する。Proof: Spec の Keep / Remove に記録した。
- [x] 本棚冒頭の説明文とページネーション方針を定める。Proof: Spec に説明文、12冊単位、ページ番号・前へ・次への受入条件を記録した。
- [x] ページ状態を本棚内の React state で管理する方針を定める。Proof: Spec に `slice` による切り出しと URL を使わない初期仕様を記録した。
- [x] ページ分割の境界条件をNode標準テストで先に書き、Redを確認する。Proof: 実装前の `npm test` は未実装モジュールで失敗した。
- [x] ページ分割関数を実装し、1ページ目・中間ページ・最終ページ・不正なページ番号のテストをGreenにする。Proof: `npm test` で6件成功。
- [x] 現在のヘッダーとヒーローを維持し、その下を説明文付きの登録順の書籍一覧へ置き換える。Proof: Playwrightでヒーロー画像・名前・紹介・リンクと本棚の共存を確認した。
- [x] 本棚を Client Component にし、React state と `slice` で1ページ12冊を切り替える。Proof: URL変更なしでページ内容が切り替わり、buildは静的生成を維持した。
- [x] 前へ・ページ番号・次への操作を実装し、ページ移動後も登録順が保たれることを確認する。Proof: 1ページ12件、2ページ目の続き12件、最終ページ8件と次ボタン無効を確認した。
- [x] Playwright CLIでデスクトップ・モバイルの表示とページ移動を確認する。Proof: 1440px、768px、390pxで表示を確認し、横はみ出しなし。
- [x] 旧ナビの遷移先を本棚へ更新する。元データや画像の削除は参照確認後に判断する。Proof: ヘッダーのリンクは `#books`、旧セクションは表示されない。
- [x] デスクトップ4列、タブレット3列、モバイル2列でカード表示を確認する。Proof: Playwrightで各viewportのcomputed grid columnsを確認した。
- [x] build と変更範囲に応じた静的確認を行い、結果を記録する。Proof: `npm run build` と `npm run lint` 成功。`git diff --check` 指摘なし。

## Files that change

- `AGENTS.md`: 仕様駆動開発と AI-DLC 運用を追加。
- `task/reading-portfolio/intent.md`: 今回の目的と制約。
- `task/reading-portfolio/spec.md`: 初期要件と受入条件。
- `task/reading-portfolio/plan.md`: 作業順と Proof。
- `src/data/books.ts`: 書籍一覧の型と初期データ。
- `src/components/BookShelf.tsx`: 静的ページ内でページ状態を持つ書籍一覧。
- `src/lib/paginateBooks.cjs` / `src/lib/paginateBooks.d.cts`: ページ計算と型。
- `tests/paginateBooks.test.cjs`: Node標準テスト。
- `package.json`: `npm test` を追加。
- `src/data/content.ts`: 本棚の日本語・英語 UI 文言。
- 既存サイトの実装ファイル: 現行構成を調査後に確定する。

## Risks

- 未コミットの既存変更を誤って上書きする可能性がある。編集前に対象ファイルを読み、差分を保つ。
- 表紙画像や一部の出版社が未登録のため、未確認情報を補って表示しない。
- 表示から外す元データやアセットは、他画面で使われていないことを確認するまで削除しない。
- 既存実装と Spec が異なる場合は、理由と影響を記録して Spec を更新する。

## Proof and completion criteria

- Spec の受入条件を満たす。
- デスクトップ幅とモバイル幅で主要コンテンツを読めることを確認する。
- `npm run build` の結果を記録する。
- 未提供データや未検証項目を完了報告に明記する。
