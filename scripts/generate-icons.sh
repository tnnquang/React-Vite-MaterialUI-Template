#!/bin/bash

# Generate PWA icons from SVG
echo "🎨 Generating PWA icons..."

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo "❌ ImageMagick not found. Please install it to generate PNG icons."
    echo "   - Windows: Download from https://imagemagick.org/script/download.php#windows"
    echo "   - macOS: brew install imagemagick"
    echo "   - Ubuntu: sudo apt-get install imagemagick"
    echo ""
    echo "Or manually create PNG files from the SVG files in public/ folder"
    exit 1
fi

# Generate PNG icons
convert public/pwa-192x192.svg public/pwa-192x192.png
convert public/pwa-512x512.svg public/pwa-512x512.png

echo "✅ PWA icons generated successfully!"
echo "   - public/pwa-192x192.png"
echo "   - public/pwa-512x512.png"
