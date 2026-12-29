# 依存パッケージ脆弱性修正 Intent

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 変更をpushし、Vercel Productionを確認する
- Blocker: なし

## Problem

`npm audit` が16件の依存脆弱性（重大2、高9、中4、低1）を報告した。本番依存にも6件（高4、中2）が含まれる。

## Proposed outcome

脆弱な依存パッケージを、既存major範囲内で更新できるものから修正し、残りを明確に報告する。

## Constraints

- `npm audit fix` を使い、`--force`によるmajor更新は行わない。
- UI・サイト機能を変えない。
- test・lint・buildを確認し、依存更新をコミット・pushしてVercelを再確認する。
