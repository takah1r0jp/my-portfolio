# 依存パッケージ脆弱性修正 Plan

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Order of work

- [x] 変更前の audit 件数と脆弱な直接・間接依存を確認する。Proof: `npm audit` は全16件、本番依存は6件。
- [x] `npm audit fix --dry-run --json` でmajorを越えずに可能な修正を調べる。Proof: dry-runが複数の互換更新を提案した。
- [x] `npm audit fix` を実行し、変更された依存と残存脆弱性を確認する。Proof: compatible updatesと、PostCSS 8.5.35 overrideを追加。再監査で0件。
- [x] test・lint・build・auditを再実行する。Proof: `npm audit` 0件、`npm test` 6件成功、`npm run lint`成功、`npm run build`成功。
- [x] 変更をコミット・pushし、Vercel statusを確認する。Proof: `27463ed fix: resolve dependency security vulnerabilities` を `origin/main` へpush。GitHubのVercel statusは `success`。

## Files that change

- `package-lock.json` と、safe fixで直接依存範囲の修正が必要な場合は `package.json`。
- `task/dependency-security/intent.md`, `spec.md`, `plan.md`。

## Risks

- lockfileのtransitive dependency更新でlint/buildの互換性問題が起きる可能性がある。
- major更新が必要な修正は適用せず、必要な判断と影響を報告する。

## Proof and completion criteria

- 実行コマンドと audit 件数、test・lint・buildの結果、Vercel deployment statusを記録する。
