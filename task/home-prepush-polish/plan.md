# トップ画面の微調整 Plan

- Status: Closed
- Owner: Codex
- Updated: 2026-12-29
- Next action: なし
- Blocker: なし

## Order of work

- [x] Heroの氏名・リンク、Books説明とレイアウトCSSを確認する。Proof: Heroにsection-gridの後勝ち指定があり、画像が大きくテキスト列とリンク領域が圧迫されていた。
- [x] 氏名を2行で分け、名の上にmarginを追加する。
- [x] Qiita・Xをsolid buttonにする。
- [x] XにロゴSVG、Qiitaに公式配布アイコンを加える。Proof: `public/qiita-icon.png`を公式メディアキットから取得し、`src/app/page.tsx`で表示する。公式ガイドはSNS等と並べてQiitaを紹介する用途を事前確認不要としている。
- [x] Hero画像の比率を抑え、3つの連絡先を常時一列にするCSSを追加する。Proof: Heroの2列比率をテキスト0.95対画像1.05にし、連絡先をnowrapとclampで調整。
- [x] Booksの紹介文を一文に短くする。
- [x] test・lint・buildを実行する。Proof: `npm test` 6件成功、`npm run lint`成功、`npm run build`成功。
- [ ] ブラウザーでPC・タブレット・モバイル幅の画面を確認する。Proof: Playwright CLIの起動が完了せず、Chromeからローカルページを開いても画面が空白のため未確認。サーバー自体はHTTP 200を返す。
- [x] ローカルURLをユーザーに提示した。Proof: `http://127.0.0.1:3000`。ユーザーはcommit・pushを明示的に依頼した。
- [x] 関連差分をcommit・pushした。Proof: `0269e23 feat: refine portfolio hero and social links` を `origin/main` へpush。

## Completion note

- UIの実ブラウザー確認は環境のChromeが空白表示になり未完了。production build成功、ローカルサーバーはHTTP 200、QiitaアイコンもHTTP 200を確認した。ユーザーのcommit・push指示を受けて公開反映へ進んだ。

## Files that change

- `src/data/portfolio.ts`: 姓・名を分ける。
- `src/data/content.ts`: Booksの紹介文。
- `src/app/page.tsx`: 姓・名の表示とsocial button class。
- `src/app/globals.css`: 氏名行の間隔。
- `task/home-prepush-polish/intent.md`, `spec.md`, `plan.md`。

## Risks

- 2行表示でモバイルHeroが長くなる。縦の余白と画像位置を画面で確認する。

## Proof and completion criteria

- desktop・tablet・mobile・320pxでHero比率、3ボタンの一列表示、横はみ出しをブラウザー確認する。未実施。
- test・lint・build結果。
- pushはユーザーのプレビュー確認後に行う。
