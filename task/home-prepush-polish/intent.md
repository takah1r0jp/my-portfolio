# トップ画面の微調整 Intent

- Status: In progress
- Owner: Codex
- Updated: 2026-12-29
- Next action: 承認済みの変更をcommit・pushする
- Blocker: ユーザーのプレビュー確認待ち

## Problem

Heroで姓と名の間隔が狭く、ひとつの名前として視認しにくい。ダークテーマでQiitaとXのボタンが白塗りになっていない。Booksの説明が長く、途中で折り返している。

## Proposed outcome

姓と名を2行に分け、名の行の上に余白を入れる。GitHub・Qiita・Xを同じ塗りボタンにし、Booksの説明を短くする。

## Constraints

- Hero全体の文字サイズ・テーマ・配置を保つ。
- Booksの説明を「今までに読んだ本を記録しています。」にする。
- 変更後のローカルプレビューを提示する。
- ユーザーが2026-12-29にcommit・pushを明示的に依頼した。
