# 依存パッケージ脆弱性修正 Spec

- Status: Closed
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了
- Blocker: なし

## Requirements

- 変更前後の `npm audit` 件数を記録する。
- `npm audit fix` を `--force`なしで実行する。
- 修正不能な依存やmajor更新が必要な依存を識別する。
- test・lint・buildを実行し、Vercel Productionを確認する。

## Acceptance criteria

- 可能な範囲で全依存の脆弱性を解消する。
- 残る脆弱性があれば、パッケージ、深刻度、修正に必要な変更を記録する。
- 既存機能の test・lint・build が成功する。

## Verification result

- `npm audit`: 0 vulnerabilities。
- `npm test`: 6件成功。
- `npm run lint`: 成功。Next.js 15.5.31 の `next lint` 廃止予定警告あり。
- `npm run build`: 成功。`/` は静的ページとして生成。
- Vercel Production: commit `27463ed` のstatusが `success`。

## Areas of concern

- `npm audit fix` はlockfile上のtransitive dependencyを複数更新する可能性がある。
- `npm audit fix --force` はsemver-major更新を伴う可能性があるため初期範囲に含めない。
