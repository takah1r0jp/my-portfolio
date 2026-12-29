# 書影取得フロー Spec

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 新しい本を登録するときに仕様に沿ってISBNと書影を設定する
- Blocker: なし

## Requirements

- BookデータにISBN-13を任意項目として持たせる。
- `npm run book:lookup-cover -- <ISBN-13>` を実行すると、openBDの書誌APIを1回呼び、返された書影URLまたは未登録状態を表示する。
- openBDが書影を持たない場合、サイト管理者はISBNと版を出版社公式書籍ページで照合し、公式ページに掲載された画像URLを`cover`に記録できる。
- lookupコマンドは画像ファイルを保存せず、`books.ts`や他のファイルを書き換えない。
- `cover`にはISBNと版を照合したopenBDまたは出版社公式のHTTPS書影URLか`null`を登録する。
- `sourceUrl`にはISBNと書影を確認した出版社公式書籍ページを記録する。
- ブラウザーは表示対象の書影URLを直接読み込み、ISBN書誌APIを呼ばない。
- 書影はブラウザーのlazy loadingを使い、ページネーションで表示する12件を越えて不要に読み込まない。
- 書影がない、URLが不正、または画像リクエストが失敗した場合は表紙なし表示へフォールバックする。
- openBD画像をNext.jsの画像最適化API経由にせず、元URLのまま配信する。
- 日本語・英語の本メタデータや既存のページネーション順は変更しない。

## Data contract

- `isbn13`: ISBN-13の数字13桁。登録できない・版を特定できない場合は`null`。
- `cover`: ISBNと版を照合したOpenBDまたは出版社公式のHTTPS画像URL、または`null`。
- `summary`、`reflection`、`category`、`status`はサイト管理者が入力する値とし、lookupで更新しない。

## Acceptance criteria

- 有効なISBN-13のAPI応答に書影がある場合、lookupがURLを返す。
- APIが書誌情報なし、書影なし、HTTP失敗を返す場合を区別し、適切な結果またはエラーにする。
- 不正なISBN-13では外部リクエストを行わない。
- 画像URLが設定されたカードでは、ブラウザーが登録済みの公式画像URLを直接読み込み、ISBN lookupリクエストを送らない。
- 書影URLが欠落または画像取得失敗の場合、カードレイアウトを保ったまま代替表示する。
- テスト、lint、buildが成功する。

## Areas of concern

- 公開GitHubリポジトリに書影画像を置かないため、画像表示はopenBDの可用性と訪問者の接続に依存する。
- openBDの書影収録範囲は全書籍を保証しない。現行APIは旧版から収録範囲が変わっている。
- 同一タイトルでも版によりISBN・表紙が異なる。ISBNが確認できない場合は誤った版を表示しない。
- openBDから取得した書誌・書影データは本の紹介目的に限って使い、規約変更や削除要請に対応する。
- 出版社画像を使う場合は出版社の公開する商品ページを出典として記録し、画像をGitへ複製しない。

## Verification

- `npm test`: 11件成功。
- `npm run lint`: 成功。Next.jsから`next lint`の将来廃止に関する警告あり。
- `npm run build`: 成功。トップページは静的生成。
- 公式画像URLはローカルからHEADリクエストを送り、HTTP 200と`image/jpeg`を確認した。
- ローカルページはHTTP 200を返し、初期ページのHTMLに12件の書影URLが含まれる。
