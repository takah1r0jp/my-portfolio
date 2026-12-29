# ダークテーマとBooks表記 Spec

- Status: Verified
- Owner: Codex
- Updated: 2026-12-29
- Next action: 完了。次の依頼まで待つ
- Blocker: なし

## Requirements

- 初回アクセスでlocalStorageにテーマ選択がない場合、ページをダークテーマで描画する。
- localStorageに `light` がある場合はライトテーマを描画し、`dark` がある場合はダークテーマを描画する。
- テーマ切替ボタンで両テーマを切り替え、選択をlocalStorageへ保存する。
- ヘッダーの書籍セクションリンクと書籍セクション見出しを「Books」に統一する。
- 書籍データ、カード、登録順、ページネーションは変えない。

## Acceptance criteria

- 保存済み設定がない状態の初回描画で背景が暗い。
- 保存済みのライト設定を反映し、更新後も保持する。
- ライト／ダークの両方でボタンのラベルとアイコンが反対側のテーマへの切替を示す。
- ナビとセクション見出しは「Books」と表示される。
- デスクトップ・モバイルで横はみ出しがなく、buildとテストが通る。

## Verification result

- 保存なしの初回表示: `data-theme=dark`、body background `rgb(20, 20, 20)`。
- ナビ・セクション見出し: どちらも `Books`。
- 切替でlightになりlocalStorageへ保存。reload後もlightを復元。ボタンの切替ラベルも確認。
- Playwrightで1440×900と390×844を確認。横はみ出しなし。
- `npm test`: 6件成功。`npm run lint` と `npm run build` が成功。
- Vercel Production: commit `1d470d9` のstatusが `success`。

## Areas of concern

- ダーク色をCSSの初期値にすることで、Hydration前の白いフラッシュを避ける。保存済みライト設定はClient Componentの初回effectで反映するため、ブラウザーの更新直後に短い色変化が発生する可能性がある。
