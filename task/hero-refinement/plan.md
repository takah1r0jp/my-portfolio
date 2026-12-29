# Hero の微修正 Plan

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Order of work

- [x] 既存表示をブラウザーで確認し、修正後の文言・リンク・画像比率を検証する。修正前は在学中の紹介、GitHub とメール、可変比率（実測約 1.27）だった。
- [x] 紹介文を2026年9月修了・RIKEN所属・MLLM Visual Reasoningに更新する。
- [x] Hero の外部リンクを GitHub・Qiita・X にし、メールをプロフィールデータから除く。
- [x] Hero 画像にレスポンシブな固定アスペクト比を設定する。デスクトップ 3:2、800px 以下 1:1。
- [x] デスクトップ・モバイルで表示を確認し、test・build・lintを実行する。

## Files that change

- `src/data/portfolio.ts`: 紹介文とプロフィールリンク。
- `src/app/page.tsx`: Hero のリンク表示。
- `src/app/globals.css`: Hero 画像の安定したアスペクト比。
- `task/hero-refinement/intent.md`, `spec.md`, `plan.md`: 目的・要件・Proof。

## Risks

- 画像比率を固定すると既存のトリミング量が変わるため、デスクトップとモバイルの実画面で確認する。

## Proof and completion criteria

- `npm test`、`npm run build`、`npm run lint` の結果を記録する。
- `npm test`: 成功（6 tests）。
- `npm run lint`: 成功（警告・エラーなし）。
- `npm run build`: 成功。`/` は静的ページとして生成。
- Playwright CLI で 1440×900 と 390×844 を確認。画像枠はそれぞれ 3:2 と 1:1、モバイルの横はみ出しなし。GitHub・Qiita・X が表示され、メールリンクなし。
- スクリーンショットの目視でも Hero のレイアウト崩れなし。
