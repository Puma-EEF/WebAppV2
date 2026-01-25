const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function trimIcons(inputFolder, outputFolder) {
    // Create output folder if it doesn't exist
    if (!fs.existsSync(outputFolder)) {
        fs.mkdirSync(outputFolder, { recursive: true });
    }

    // Get all PNG files
    const files = fs.readdirSync(inputFolder).filter(f => f.toLowerCase().endsWith('.png'));

    console.log(`Processing ${files.length} PNG files...`);

    for (const filename of files) {
        const inputPath = path.join(inputFolder, filename);
        const outputPath = path.join(outputFolder, filename);

        try {
            const metadata = await sharp(inputPath).metadata();
            
            // Crop to left half (64px width, full height)
            await sharp(inputPath)
                .extract({ left: 0, top: 0, width: 64, height: metadata.height })
                .toFile(outputPath);

            console.log(`✓ ${filename} (${metadata.width}x${metadata.height} -> 64x${metadata.height})`);
        } catch (error) {
            console.error(`✗ Error processing ${filename}:`, error.message);
        }
    }

    console.log('Done!');
}

const inputFolder = 'public/icons';
const outputFolder = 'public/icons_trimmed';

trimIcons(inputFolder, outputFolder);
