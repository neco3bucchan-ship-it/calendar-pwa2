/**
 * PWAアイコン生成スクリプト
 * SVGからPNGアイコンを生成します
 * 
 * 使用方法:
 * npm install --save-dev sharp
 * node scripts/generate-icons.js
 */

const fs = require('fs');
const path = require('path');

// sharpライブラリを使用してSVGからPNGを生成
async function generateIcons() {
  try {
    // sharpがインストールされているか確認
    const sharp = require('sharp');
    
    // __dirnameが正しく動作しない場合に備えて、相対パスを使用
    const scriptDir = __dirname || process.cwd();
    const publicDir = path.resolve(scriptDir, '../public');
    const svgPath = path.join(publicDir, 'icon.svg');
    const icon192Path = path.join(publicDir, 'icon-192x192.png');
    const icon512Path = path.join(publicDir, 'icon-512x512.png');
    
    console.log('📁 作業ディレクトリ:', publicDir);
    
    // SVGファイルが存在するか確認
    if (!fs.existsSync(svgPath)) {
      console.error('❌ icon.svg が見つかりません。先にSVGファイルを作成してください。');
      process.exit(1);
    }
    
    console.log('🔄 アイコンを生成中...');
    
    // 192x192のアイコンを生成
    await sharp(svgPath)
      .resize(192, 192)
      .png()
      .toFile(icon192Path);
    console.log('✅ icon-192x192.png を生成しました');
    
    // 512x512のアイコンを生成
    await sharp(svgPath)
      .resize(512, 512)
      .png()
      .toFile(icon512Path);
    console.log('✅ icon-512x512.png を生成しました');
    
    console.log('🎉 すべてのアイコンが正常に生成されました！');
    console.log(`📁 保存場所: ${publicDir}`);
    
  } catch (error) {
    if (error.code === 'MODULE_NOT_FOUND') {
      console.error('❌ sharp ライブラリが見つかりません。');
      console.log('📦 以下のコマンドでインストールしてください:');
      console.log('   npm install --save-dev sharp');
      process.exit(1);
    } else {
      console.error('❌ エラーが発生しました:', error.message);
      process.exit(1);
    }
  }
}

generateIcons();

