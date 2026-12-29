# Hero 氏名フォント変更 Plan

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Order of work

- [x] 既存フォント構成を確認し、同梱可能な教科書系ゴシックを選ぶ。Proof: BIZ UDPゴシックはSIL OFLで配布され、Fontsourceに日本語700 weightがある。
- [x] BIZ UDPゴシック Bold を追加し、日本語氏名見出しだけに適用する。Proof: `package.json`、`package-lock.json`、`src/app/globals.css`。
- [x] Playwrightでデスクトップ・モバイルの氏名と英字名のフォント、レイアウトを確認する。Proof: 1440×900・390×844で日本語は BIZ UDPGothic、英字は Inter。横はみ出しなし。
- [x] test・lint・buildを実行する。Proof: `npm test` 6件成功、`npm run lint` 成功、`npm run build` 成功。
- [x] 変更をコミット・pushし、Vercel Productionのstatusを確認する。Proof: `dc624fa feat: use BIZ UDP Gothic for hero name` を `origin/main` へpush。GitHubのVercel statusは `success`。

## Files that change

- `package.json`, `package-lock.json`: BIZ UDPゴシック。
- `src/app/globals.css`: フォント読み込みとHeroの日本語氏名に適用。
- `task/hero-font/intent.md`, `spec.md`, `plan.md`: 目的、受入条件、Proof。

## Risks

- Bold の字面や幅が変わる。PCとモバイルの画面で折り返しを確認する。

## Proof and completion criteria

- 日本語見出しと英字名の computed font family をブラウザーで確認する。
- デスクトップ・モバイルで横はみ出しがなく、既存の配置が崩れないことを確認する。
- test・lint・buildの結果を記録する。
