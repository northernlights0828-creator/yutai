# 優待残高(丸亀製麺・すかいらーく 株主優待カード管理)

Android の Chrome でホーム画面に追加して使う Web アプリ(PWA)。GitHub Pages で公開し、データは GitHub の非公開 Gist に自動同期する。

公開URL(想定): https://northernlights0828-creator.github.io/yutai/

## ファイル構成

| ファイル | 役割 |
|---|---|
| index.html | アプリ本体(画面・処理すべて) |
| manifest.webmanifest | アプリ名・アイコン・色(ホーム画面に追加したときの見た目) |
| sw.js | オフライン対応。ネット優先で、つながらない時だけ保存版を使う |
| icon-192.png / icon-512.png / icon-maskable-512.png | アイコン |

このリポジトリにはカード番号などのデータは入らない(コードだけ)。だから公開リポジトリでよい。

## データの置き場所

- 端末: localStorage の `yutai-store` = `{ t: 最終変更時刻, cards: [...] }`
- クラウド: 非公開 Gist のファイル `yutai-zandaka-data.json`(同じ形)
- カード1件: `{ id, name, issuer: "marugame"|"skylark", cardNumber(16桁), cardPin(6桁), confirmUrl, memo, createdAt }`
- 同期のルール: 変更のたびに1.5秒後にアップロード。開いた時・画面に戻った時にダウンロードし、`t` が新しい方を採用(端末が空なら必ずクラウド側)

## 注意点

- **カブ価予想と同じ `github.io` 上にあるので、localStorage とキャッシュを共有している。** そのため
  - トークンはカブ価予想の `kabu-gh` があれば自動で使う(自分用は `yutai-gh`)
  - キーやキャッシュ名は必ず `yutai-` で始める。他アプリのものを消さない
  - カブ価予想の sw.js も「`kabu-` で始まるキャッシュだけ消す」ように直してある
- 同期は「新しい方で丸ごと上書き」。2台で同時に別の券を編集すると、後から保存した方だけが残る(1人で使う前提なので許容)
- 丸亀の自動ログインは公式ログインフォームと同じPOST(`cardId1〜4`, `cardPin`, `kind=ログイン`, Shift_JIS)。公式サイトの作りが変わると開けなくなる → 情報入力の番号コピーで手入力できる
- すかいらーくは番号・PIN不要。個人ごとの確認URLを開くだけ
- 発行会社を増やすときは index.html の `ISSUERS` に1つ足す
- sw.js はネット優先なので、ファイルを更新しても版番号を上げる必要はない
