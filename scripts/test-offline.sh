#!/bin/bash

echo "🔧 Testing Offline PWA Functionality"
echo "=================================="

echo "📦 Building application..."
cd /d/Project/hoa-don-dien-tu
yarn build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🌐 Starting preview server..."
    echo "📋 Test Steps:"
    echo "1. Open http://localhost:4173"
    echo "2. Navigate around the app to cache pages"
    echo "3. Open DevTools > Network tab"
    echo "4. Set to 'Offline' mode"
    echo "5. Try navigating to different pages"
    echo "6. Pages should load from cache or show offline fallback"
    echo ""
    echo "🔍 Expected Results:"
    echo "- Previously visited pages should load from cache"
    echo "- New pages should show offline fallback page"
    echo "- Static assets should load from cache"
    echo "- Back button should work properly"
    echo ""
    echo "Press Ctrl+C to stop server"
    
    yarn preview
else
    echo "❌ Build failed!"
    exit 1
fi
