# daily notes（nichijo-note.net）

家電の価格と買い物の記録を書く個人サイト。素の HTML/CSS だけで作ってあり、GitHub Pages でそのまま公開できる形にしてあります（ジェネレータは使っていません）。

サイト名は「daily notes」。キャッチコピーは「様々なもののお得が発信できたらな。」。

## 構成

| ファイル | 内容 |
|---|---|
| `index.html` | トップページ（カテゴリ入口、観測記録の索引） |
| `kaden.html` | カテゴリ「家電と価格しらべ」（家族の人数ごとの索引） |
| `kaden-sentakuki-*.html` | 洗濯機の観測記録（グループ別：hitori / futari / family / large） |
| `kaden-reizouko-*.html` | 冷蔵庫の観測記録（hitori / futari） |
| `kaden-range-hitori.html` | 電子レンジ（一人暮らし）の観測記録 |
| `kaden-soujiki-family.html` | 掃除機（ファミリー）の観測記録 |
| `kaden-suihanki-family.html` | 炊飯器（ファミリー）の観測記録 |
| `kaden-aircon-family.html` | エアコン（ファミリー）の観測記録 |
| `kaden-tv-family.html` | テレビ（ファミリー）の観測記録 |
| `review.html` | カテゴリ「買い物とレビュー」の記事一覧 |
| `kakei.html` | カテゴリ「家計と暮らし」の記事一覧 |
| `article-template.html` | 記事のテンプレート（記事を書くときの雛形） |
| `about.html` | このサイトについて（運営、書くときに決めていること） |
| `privacy.html` | プライバシーポリシー（アクセス解析・Cookie・アフィリエイトについて） |
| `disclosure.html` | 広告についての開示（Amazon アソシエイト必須表示、PR 表記の方針） |
| `contact.html` | お問い合わせ（メールアドレスは未定・プレースホルダ） |
| `assets/style.css` | 共通 CSS（生成り背景。カテゴリごとに差し色） |
| `CNAME` | カスタムドメイン設定（nichijo-note.net） |

## 記事の追加手順

1. `article-template.html` をコピーして、記事用のファイル名で保存する（ルート直下に置くのが簡単。サブフォルダに置く場合は相対パスの調整が必要）
2. `<title>` と `<meta name="description">`、カテゴリタグ、状態ラベル、見出しを書き換える
3. テンプレートの型に沿って本文を書く
   - 判定（結論）を先に（`.conclusion` ブロック）
   - 選び方の要点、候補の機能比較表（`table.compare`）
   - 価格の動き・最安（確認日を必ず添える）
   - 買い時判定と根拠、参考リンク、更新履歴
4. 広告を含む記事では、冒頭の PR 表記ブロック（`.pr-note`）を必ず残す
5. 対応するカテゴリページの索引に、新しい記事への導線を追加する
6. トップページ（`index.html`）の「観測記録の索引」にも追加する

## 表記ルール

- サイト名は「daily notes」で統一する（個人名は出さない）
- 文章はシンプルに書く。短い文、普通の言葉。宣伝文句や、整いすぎた言い回しは避ける
- 状態はラベルで示す：観測中／買い時／様子見／見送り／購入済み／判定済み（クラスは `stamp-*`）
- 広告を含む記事には必ず PR 表記を入れる（`disclosure.html` の方針参照）
- 価格情報には必ず確認時点を明記する
- 日記・ブログ形式にはしない。案件ごとの観測記録として書く
