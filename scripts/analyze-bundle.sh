#!/bin/bash

# Bundle analysis script for Vite project

echo "🚀 Starting bundle analysis..."

# Clean previous build
echo "🧹 Cleaning previous build..."
rm -rf dist

# Build with analysis
echo "📦 Building project with analysis..."
npm run build

# Check if stats.html was generated
if [ -f "dist/stats.html" ]; then
    echo "📊 Bundle analysis generated at dist/stats.html"
    
    # Calculate total bundle size
    total_size=$(du -sh dist | cut -f1)
    echo "📏 Total bundle size: $total_size"
    
    # List all chunks with sizes
    echo "📋 Chunk breakdown:"
    find dist -name "*.js" -type f -exec du -h {} + | sort -hr
    
    # Compression report
    echo "🗜️  Compression report:"
    if [ -d "dist" ]; then
        original_size=$(find dist -name "*.js" -not -name "*.gz" -not -name "*.br" -type f -exec du -c {} + | tail -1 | cut -f1)
        gzip_size=$(find dist -name "*.gz" -type f -exec du -c {} + | tail -1 | cut -f1)
        brotli_size=$(find dist -name "*.br" -type f -exec du -c {} + | tail -1 | cut -f1)
        
        echo "Original: ${original_size}K"
        echo "Gzip: ${gzip_size}K ($(echo "scale=1; $gzip_size * 100 / $original_size" | bc)% of original)"
        echo "Brotli: ${brotli_size}K ($(echo "scale=1; $brotli_size * 100 / $original_size" | bc)% of original)"
    fi
    
    echo "✅ Analysis complete! Opening stats.html..."
else
    echo "❌ Bundle analysis failed - stats.html not found"
    exit 1
fi
