# Vercel デプロイ復旧 Plan

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Order of work

- [x] GitHub への初回 push と Vercel の失敗ステータスを確認する。Proof: `7efef1a` は `main` に反映。Vercel はビルド後、Next.js 15.3.5 の脆弱性ブロックで停止。
- [x] 公式の修正済みリリースを確認し、Next.js 15.5.31 と同版の lint config へ更新する。Proof: `package.json` と `package-lock.json` を更新。
- [x] テストと lint を再実行する。Proof: `npm test` 6件成功、`npm run lint` 成功（廃止予定の警告のみ）。
- [x] 本番 build を確認する。Proof: `npm run build` が成功し、`/` を静的ページとして生成。
- [x] 依存修正を Semantic Commit Message でコミットし、`main` に push する。Proof: `948187e fix: update Next.js to patched release` を `origin/main` へ push。
- [x] GitHub の Vercel status が success になることを確認する。Proof: commit `948187e` の Vercel status が `success`、説明は `Deployment has completed`。

## Files that change

- `package.json`: Next.js と ESLint config の修正版。
- `package-lock.json`: npm lockfile。
- `task/deployment-remediation/intent.md`, `spec.md`, `plan.md`: 目的・要件・進捗・Proof。

## Risks

- Next.js の更新で実装や build の互換性問題が現れる可能性がある。ローカルの test・lint・build を push 前に実行する。
- セキュリティブロックは既存の脆弱バージョン検出に起因し、画面実装のビルドエラーではない。

## Proof and completion criteria

- `npm test`、`npm run lint`、`npm run build`、`git diff --check` が成功する。
- Vercel Production deployment が最新コミットで成功する。
- Vercel の警告により公開済み環境の秘密情報ローテーションが必要と示された場合は、対象を特定してユーザーへ報告する。
