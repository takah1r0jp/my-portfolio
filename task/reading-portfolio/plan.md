# 読書記録ポートフォリオの Plan

- Status: In progress
- Owner: Codex
- Updated: 2026-12-28
- Next action: 現行ページ、スタイル、データ配置を確認して実装計画を具体化する
- Blocker: 実際の紹介文・読書データが未提供。構造と空状態の実装は先行可能

## Order of work

- [x] 新規タスク `task/reading-portfolio/` を作り、Intent／Spec／Plan を記録する。Proof: 3 文書を作成し、依頼内容と初期受入条件を記録した。
- [ ] 現行ページ・スタイル・データ配置と作業ツリー差分を調べ、必要なファイルと既存実装との食い違いをこの Plan に記録する。
- [ ] 本人紹介と読書一覧を、実データを捏造せずに表示できる構成へ実装する。Proof: Spec の受入条件に沿ったページ確認。
- [ ] 白基調のレスポンシブな表示とアクセシビリティを実装する。Proof: デスクトップ幅・モバイル幅での表示確認。
- [ ] build と変更範囲に応じた静的確認を行い、結果を記録する。Proof: 実行コマンドと結果。

## Files that change

- `AGENTS.md`: 仕様駆動開発と AI-DLC 運用を追加。
- `task/reading-portfolio/intent.md`: 今回の目的と制約。
- `task/reading-portfolio/spec.md`: 初期要件と受入条件。
- `task/reading-portfolio/plan.md`: 作業順と Proof。
- 既存サイトの実装ファイル: 現行構成を調査後に確定する。

## Risks

- 未コミットの既存変更を誤って上書きする可能性がある。編集前に対象ファイルを読み、差分を保つ。
- 実際の紹介内容・書籍情報が未提供のため、データのない状態を完成した実績として見せない。
- 既存実装と Spec が異なる場合は、理由と影響を記録して Spec を更新する。

## Proof and completion criteria

- Spec の受入条件を満たす。
- デスクトップ幅とモバイル幅で主要コンテンツを読めることを確認する。
- `npm run build` の結果を記録する。
- 未提供データや未検証項目を完了報告に明記する。
