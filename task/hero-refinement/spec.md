# Hero の微修正 Spec

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Requirements

- 自己紹介に「2026年9月に東北大学大学院を修了」「現在は理化学研究所（RIKEN）に所属」「MLLM の Visual Reasoning を研究」を含める。
- Hero の外部リンクは GitHub、Qiita、X を表示し、メールリンクを表示しない。
- 外部リンクには `target="_blank"` と `rel="noopener noreferrer"` を設定する。
- Hero 画像にデスクトップとモバイルそれぞれの明示的なアスペクト比を設定する。
- 既存の Hero のレイアウト、配色、タイポグラフィ、テーマ切替は維持する。
- 本棚やページネーションの表示・動作は変えない。

## Acceptance criteria

- Hero の文言が現在の所属と研究対象を説明し、大学院在学中の表現が残っていない。
- Hero に GitHub、Qiita、X が表示され、メールリンクがない。
- 画像の幅・高さがデスクトップとモバイルで安定し、画像の縦横比が画面幅で意図せず変わらない。
- 変更後も build と lint が成功する。
- test が成功する。
- 1440px と 390px の viewport で Hero を確認し、画像比率と横はみ出しを検証する。

## Areas of concern

- 研究紹介は MLLM の Visual Reasoning までに留め、具体的な研究室名やテーマを追加しない。
