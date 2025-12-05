const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function convertSvgToPng(svgPath, pngPath, size) {
    try {
        const svgBuffer = fs.readFileSync(svgPath);
        await sharp(svgBuffer)
            .resize(size, size)
            .png()
            .toFile(pngPath);
        console.log(`✅ Converted ${svgPath} to ${pngPath} (${size}x${size})`);
    } catch (error) {
        console.error(`❌ Error converting ${svgPath}:`, error.message);
    }
}

async function convertAllIcons() {
    const iconsDir = path.join(__dirname, 'icons');
    
    // Convert all icon sizes
    await convertSvgToPng(
        path.join(iconsDir, 'icon16.svg'),
        path.join(iconsDir, 'icon16.png'),
        16
    );
    
    await convertSvgToPng(
        path.join(iconsDir, 'icon48.svg'),
        path.join(iconsDir, 'icon48.png'),
        48
    );
    
    await convertSvgToPng(
        path.join(iconsDir, 'icon128.svg'),
        path.join(iconsDir, 'icon128.png'),
        128
    );
    
    console.log('\n🎉 All icons converted successfully!');
    console.log('Your Chrome extension now has proper PNG icons.');
}

convertAllIcons().catch(console.error);
