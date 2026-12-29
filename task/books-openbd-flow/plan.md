# 書影取得フロー Plan

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 新しい本を登録するときにISBNと公式書影を照合する
- Blocker: なし

## Decisions

- 表紙画像ファイルはGitHubへcommitしない。
- 本データにはISBNと書影URLだけを保存する。
- openBDに書影がない場合は、同じISBNの出版社公式ページが配信する書影URLと出版社ページURLを保存する。画像ファイルは複製しない。
- lookupはローカルで明示実行する。Vercelのbuildや訪問者のページ表示で書誌APIを呼ばない。
- ページ表示ではブラウザーが書影画像URLを直接取得する。
- 現在のページネーションサイズ12を維持する。

## Order of work

- [x] 現行Book型、カード、Nodeテスト構成を確認する。Proof: 既存の`books.ts`、`BookShelf.tsx`、Node test runnerを確認。
- [x] lookup helperとCLIの失敗系・成功系をTDDで実装する。Proof: 先に失敗するテストを追加し，実装後に`npm test`で11件成功。
- [x] Book型にISBNを追加し、確認できた既刊ISBNと書影URLを登録する。Proof: ISBN checksumと書誌情報を照合し、初期ページの12件に書影URLを設定。
- [x] カードをopenBD URLからunoptimized・lazyで読み込み、失敗時の代替表示を実装する。Proof: `npm run build`成功。トップページは静的生成。
- [x] 新規登録手順とlookupコマンドをtask文書へ記録する。Proof: `npm run book:lookup-cover -- <ISBN-13>`。
- [x] test・lint・buildを実行する。Proof: `npm test` 11件成功，`npm run lint`成功，`npm run build`成功。
- [x] 差分と画像バイナリを確認する。Proof: `git diff --check`成功。新規変更に書影画像ファイルなし。
- [x] OpenBD書影がない本に出版社公式書影を登録し、画像ホストをNext.jsへ許可する。Proof: ISBNと公式ページを照合し、各URLがHTTP 200・JPEGを返すことを確認。
- [x] test・lint・buildを再実行する。Proof: `npm test` 11件成功、`npm run lint`成功、`npm run build`成功。ローカルページHTTP 200、HTMLに12件の画像URL。

## Execution note

- CLIの外部API再確認はネットワーク制限のため`fetch failed`となった。fake fetchテストと，実装前に確認したOpenBD応答・画像URLのHTTP 200をProofとして採用する。
- 2026-12-30にローカルからlookupを再確認し，思考の整理学のURLを取得できた。他の確認済みISBNはOpenBD書影なしで，想定URLも404だった。
- ISBNと表紙URLがそろっているのは当初思考の整理学のみだった。ISBNが確認できた本には版元情報に基づくISBNを追加し，誤った持たざる者の戦略のISBNを修正した。
- 出版社公式ページの書影URLを追加した。各URLはHTTP 200・JPEGを返した。イシューからはじめよは利用者の指定で最新改訂版（ISBN `9784862763563`）を登録した。
- ローカルページはHTTP 200を返し、初期ページに表示する12冊すべての書影URLがHTMLに含まれる。画像ファイルはGit管理対象に追加していない。

## Files that change

- `src/data/books.ts`: ISBNと確認済み書影URL。
- `src/components/BookShelf.tsx`: 直接・遅延画像読み込み、エラー時の代替表示。
- `src/lib/openbdCover.cjs` と型宣言: API lookup処理。
- `scripts/lookup-book-cover.cjs`: ローカルlookup CLI。
- `package.json`: lookupコマンド。
- `test/openbdCover.test.cjs`: ISBN検証とAPIレスポンスの単体テスト。
- `task/books-openbd-flow/intent.md`, `spec.md`, `plan.md`: 仕様・判断・Proof。

## Risks

- API呼び出しはローカルで実行し、ユニットテストでは外部ネットワークに接続しない。
- 書影画像はブラウザーからOpenBDまたは出版社公式配信元へ直接取得するため、配信障害時は代替表示を出す。
- ISBNが不明な本は、内容から版を推測しない。

## Proof and completion criteria

- ISBN-13の検証、openBDの応答とエラー処理をfake fetchでテストする。
- 本文データは静的なまま、ページ表示時には書影画像GETだけを行うことを確認する。
- `npm test`、`npm run lint`、`npm run build`を実行する。
- 画像バイナリをGit管理対象に含めない。
