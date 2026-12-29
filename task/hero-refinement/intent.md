# Hero の微修正 Intent

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Problem

Hero の紹介文が大学院在学中のままになっている。連絡先には現在使わないメールリンクがあり、必要な Qiita と X がない。また、Hero 画像の表示領域が画面幅に応じて安定しない。

## Proposed outcome

現在の Hero デザインを保ち、2026年9月の大学院修了と理化学研究所（RIKEN）への所属、MLLM の Visual Reasoning を研究していることを紹介する。Hero の外部リンクは GitHub、Qiita、X にする。画像枠に明示的なアスペクト比を設定し、各画面幅で安定して描画する。

## Constraints

- 事実をユーザーの提供範囲から広げない。
- メールアドレスを Hero とプロフィールリンクデータから除く。
- 以前の作業差分を保持する。
- Hero 以外の本棚 UI とページネーションを変更しない。
