- Status: Verified
- Owner: Codex
- Updated: 2027-01-01
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

# Spec

## Requirements
- ヘッダーの Books ナビゲーション文字を他の本文文字に近いサイズへ大きくする。
- Books セクションの Reading list ラベルと読書記録の説明文を表示しない。
- Books 見出しを現状より小さくする。
- ページ末尾に共通余白に揃えたフッターを追加する。著作権表示と portfolio に登録済みの GitHub、Qiita、X へのリンクを含む。
- 外部リンクには `target="_blank"` と `rel="noopener noreferrer"` を付ける。

## Acceptance criteria
- 不要な補助ラベルと説明文が非表示で、Books 見出しが控えめ。
- ヘッダー Books が読みやすい文字サイズ。
- フッターがページ末尾にあり、プロフィールの3リンクが動作する。
- `npm run build` が成功する。
