# PWAアイコン作成ガイド

このアプリをPWAとして完全に機能させるためには、アイコン画像が必要です。

## 必要なアイコン

以下の2つのアイコンファイルを `calendar-pwa/public/` フォルダに配置してください：

1. **icon-192x192.png** - 192x192ピクセル
2. **icon-512x512.png** - 512x512ピクセル

## アイコン作成方法

### 方法1: オンラインツールを使用（推奨）

#### Option A: PWA Builder Image Generator
1. https://www.pwabuilder.com/imageGenerator にアクセス
2. カレンダーアイコンの画像をアップロード
3. 自動的に必要なサイズを生成
4. 生成されたアイコンをダウンロード
5. `calendar-pwa/public/` フォルダに配置

#### Option B: RealFaviconGenerator
1. https://realfavicongenerator.net/ にアクセス
2. カレンダーアイコンの画像をアップロード
3. PWA設定を選択
4. 必要なサイズのアイコンを生成・ダウンロード
5. `calendar-pwa/public/` フォルダに配置

### 方法2: 画像編集ソフトを使用

お持ちの画像編集ソフト（Photoshop、GIMP、Canva等）で：
1. カレンダーアイコンの画像を開く
2. 192x192ピクセルにリサイズして `icon-192x192.png` として保存
3. 512x512ピクセルにリサイズして `icon-512x512.png` として保存
4. `calendar-pwa/public/` フォルダに配置

### 方法3: 簡単なアイコンを作成

カレンダーアイコンの画像がない場合：
1. 無料のアイコン素材サイトからカレンダーアイコンをダウンロード
   - https://icons8.com/
   - https://www.flaticon.com/
   - https://lucide.dev/icons/calendar-days (このアプリで使用しているアイコン)
2. 上記のツールでリサイズ

## アイコンのデザイン要件

- **形式**: PNG
- **背景**: 透明または単色（推奨: 青系 #2563eb）
- **サイズ**: 正確に192x192と512x512ピクセル
- **内容**: カレンダーを連想させるデザイン

## 配置後の確認

アイコンを配置したら、以下のパスにファイルが存在することを確認：
- `calendar-pwa/public/icon-192x192.png`
- `calendar-pwa/public/icon-512x512.png`

## 注意事項

- アイコンがない場合でもデプロイは可能ですが、PWAとして完全に機能しません
- iPhoneでホーム画面に追加した際、アイコンが表示されない可能性があります
- デプロイ前にアイコンを準備することを強く推奨します

