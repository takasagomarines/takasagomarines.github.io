# 高砂マリーンズ公式サイト

さいたま市浦和区・高砂小学校を拠点に活動する軟式少年野球チーム「高砂マリーンズ」の公式Webサイト（レスポンシブ対応・シングルページ）です。

## ファイル構成

- `index.html` … メインページ（シングルページ構成）
- `style.css` … スタイルシート（PC・タブレット・スマートフォン対応）
- `script.js` … ハンバーガーメニュー、ポスター拡大表示、メールコピー、トップへ戻るボタン
- `images/`
  - `favicon.png` … チームロゴ・ファビコン
  - `hero-banner.png` … チーム横断幕バナー
  - `recruitment-poster.png` … 新入部員募集ポスター

## ローカルでの確認方法

`index.html` をダブルクリックしてブラウザで開くだけで確認できます。

## GitHub Pages での公開手順

1. GitHub で新しいリポジトリを作成します（例：`takasago-marines`）。
2. このフォルダ内のファイル（`index.html`、`style.css`、`script.js`、`images/` フォルダ）をリポジトリにアップロード（または `git push`）します。
   - ※作業用の元ファイル（`images/ホームページ用画像作成.xlsx` 等）は公開に不要なため、アップロード対象から外しても問題ありません。
3. GitHub リポジトリの **Settings** → **Pages** を開きます。
4. **Build and deployment** の **Source** を `Deploy from a branch` に設定し、**Branch** に `main`（フォルダは `/ (root)`）を選択して **Save** をクリックします。
5. 数分待つと、`https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます。

## コンテンツの更新方法

- **所属選手構成**：`index.html` 内の `<!-- About & Roster Section -->`（`<table class="roster-table">`）の数値を編集してください。
- **指導方針・指導者紹介・過去の成績**：`index.html` 内の該当セクションのテキストを直接編集してください。
- **新入部員募集ポスター**：`images/recruitment-poster.png` を差し替えるだけで更新されます。
