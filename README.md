# Googleカレンダー管理PWA

iPhone向けのGoogleカレンダー管理Progressive Web App (PWA)です。

## 機能

- ✅ Googleアカウントでのログイン
- ✅ カレンダー予定の一覧表示（日付順）
- ✅ 新規予定の作成
- ✅ 既存予定の編集・更新
- ✅ PWA対応（ホーム画面に追加可能）

## ローカル開発

### 必要な環境

- Node.js 18以上
- npm または yarn

### セットアップ

1. 依存関係のインストール:
```bash
npm install
```

2. 環境変数の設定:
`env.example.txt` を参考に `.env.local` ファイルを作成し、必要な環境変数を設定してください。

3. 開発サーバーの起動:
```bash
npm run dev
```

4. ブラウザで [http://localhost:3000](http://localhost:3000) を開く

## デプロイ

### Vercelへのデプロイ

詳細なデプロイ手順は、以下のドキュメントを参照してください：

- **[ステップバイステップ デプロイガイド](../STEP_BY_STEP_DEPLOY.md)** - 最も詳しい手順書
- **[デプロイ手順書](../DEPLOYMENT_GUIDE.md)** - 概要とチェックリスト
- **[デプロイ前チェックリスト](./DEPLOY_CHECKLIST.md)** - デプロイ前の確認事項
- **[PWAアイコン作成ガイド](./PWA_ICON_GUIDE.md)** - アイコンの作成方法

### クイックスタート

1. PWAアイコンを準備（`public/` フォルダに配置）
2. Vercelアカウントを作成
3. GitHubにコードをプッシュ（またはVercelに直接アップロード）
4. Vercelでプロジェクトを作成し、環境変数を設定
5. デプロイを実行

詳細は上記のドキュメントを参照してください。

## 技術スタック

- **フレームワーク**: Next.js 16 (App Router)
- **言語**: TypeScript
- **認証**: NextAuth.js
- **スタイリング**: Tailwind CSS + Shadcn/ui
- **デプロイ**: Vercel

## ライセンス

このプロジェクトはプライベートプロジェクトです。
