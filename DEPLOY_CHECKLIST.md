# デプロイ前チェックリスト

デプロイ前に、以下の項目を確認してください。

## ✅ 必須項目

### 1. PWAアイコンの準備
- [ ] `public/icon-192x192.png` が存在する
- [ ] `public/icon-512x512.png` が存在する
- [ ] アイコンは正方形で、指定されたサイズである

**アイコン作成ツール：**
- https://realfavicongenerator.net/
- https://www.pwabuilder.com/imageGenerator

### 2. 環境変数の準備
- [ ] `GOOGLE_CLIENT_ID` を取得済み
- [ ] `GOOGLE_CLIENT_SECRET` を取得済み
- [ ] `NEXTAUTH_SECRET` を生成済み（32文字以上のランダム文字列）

**NEXTAUTH_SECRET生成コマンド（PowerShell）：**
```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

### 3. Google Cloud Platform設定
- [ ] OAuth 2.0 クライアントIDを作成済み
- [ ] 承認済みのリダイレクトURIに以下を追加済み：
  - `http://localhost:3000/api/auth/callback/google` (開発用)
  - `https://あなたのアプリ名.vercel.app/api/auth/callback/google` (本番用 - デプロイ後に追加)

### 4. コードの確認
- [ ] `calendar-pwa` フォルダ内のコードが最新である
- [ ] ビルドエラーがない（`npm run build` で確認）

## 📝 デプロイ手順

詳細は `../DEPLOYMENT_GUIDE.md` を参照してください。

1. Vercelアカウントを作成
2. GitHubにコードをプッシュ（またはVercelに直接アップロード）
3. Vercelでプロジェクトを作成
4. 環境変数を設定
5. デプロイを実行
6. Google OAuth設定を更新
7. 動作確認

## 🔍 デプロイ後の確認

- [ ] デプロイされたURLにアクセスできる
- [ ] Googleログインが動作する
- [ ] カレンダーの予定が表示される
- [ ] 予定の作成・編集ができる
- [ ] iPhoneでPWAとして動作する（ホーム画面に追加可能）

