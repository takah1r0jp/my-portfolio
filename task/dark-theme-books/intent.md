# ダークテーマとBooks表記 Intent

- Status: In progress
- Owner: Codex
- Updated: 2026-12-29
- Next action: 変更をpushし、Vercel Productionを確認する
- Blocker: なし

## Problem

初回表示がライトテーマになっており、書籍一覧の見出し「本棚」が意図する雰囲気に合わない。

## Proposed outcome

保存済みのユーザー選択がない場合はダークテーマを表示し、書籍セクションのナビと見出しを「Books」にする。

## Constraints

- 保存済みのライト／ダーク選択は尊重する。
- テーマ切替ボタンを維持する。
- 書籍一覧とページネーションの内容・挙動は変えない。
