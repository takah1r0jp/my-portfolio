# トップ画面の微調整 Spec

- Status: In progress
- Owner: Codex
- Updated: 2026-12-29
- Next action: 承認済み変更のcommit・push
- Blocker: なし

## Requirements

- Heroの氏名を「鶴巻」「敬大」の2行で表示する。
- 「敬大」の行の前に視覚的な余白を設ける。
- 英字名は従来のInter表示を保つ。
- GitHub・Qiita・Xを同じ塗りボタンにする。ダークテーマでは白背景・濃色文字にする。
- ライトテーマでは既存のinverse color tokenにより濃色背景・白文字にする。
- Booksの説明を「今までに読んだ本を記録しています。」にする。
- Heroでは画像の占有幅を抑え、画像とテキストをほぼ同じ幅で配置する。
- 画面幅に応じて調整し、GitHub・Qiita・Xの3ボタンを常に一列に収める。

## Acceptance criteria

- デスクトップとモバイルの両方で姓と名が別行になり、行間が認識できる。
- Qiita・XがGitHubと同じ塗りボタンとして表示される。
- Qiitaには公式メディアキットのアイコンを使う。
- 320px以上の画面幅で3つの連絡先ボタンが一列に表示され、横にはみ出さない。
- デスクトップではHero画像がHero内のおよそ半分以下の幅になり、テキスト領域が確保される。
- Booksの説明はデスクトップで一行に収まる短さにする。
- テーマ切替、Books表示、横はみ出しのないレイアウトを維持する。
- test・lint・buildが成功する。
- ローカルプレビューを提示し、ユーザーがcommit・pushを依頼するまで外部へpushしない。

## Areas of concern

- 氏名が2行に固定されるため、モバイルでHeroの縦方向の高さが増える。実画面で確認する。
