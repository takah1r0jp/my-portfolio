# Hero 氏名フォント変更 Spec

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Requirements

- 日本語の氏名見出しに BIZ UDPゴシック Bold を使う。
- 英字名は現在の Inter のままにする。
- BIZ UDPゴシックをローカルの web font として配信し、端末依存をなくす。
- 既存のHeroレイアウト、文字サイズ、色、本文フォントを変えない。

## Acceptance criteria

- `h1` の computed font family に BIZ UDPGothic が設定されている。
- 英字名の computed font family は Inter のまま。
- デスクトップ・モバイルで見出し表示が崩れない。
- `npm run build` と `npm run lint` が成功する。

## Verification result

- Playwright CLI: 1440×900 と 390×844 で日本語名の computed font family は BIZ UDPGothic、英字名は Inter。横はみ出しなし。
- `npm test`: 6件成功。
- `npm run lint`: 成功。Next.js 15.5.31 の `next lint` 廃止予定警告あり。
- `npm run build`: 成功。`/` は静的ページとして生成。

## Areas of concern

- BIZ UDPゴシックは教育・文書向けのUDゴシックであり、端末同梱の「UDデジタル教科書体 NK-R」とは別書体。商用プロプライエタリな教科書フォントを無断で配信せず、OFLライセンスのBIZ UDPゴシックを同梱して見た目を統一する。
