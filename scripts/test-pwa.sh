#!/bin/bash

# Script to test PWA functionality
echo "🚀 Starting PWA Test..."

echo "📦 Building the application..."
yarn build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    echo "🌐 Starting preview server..."
    echo "Visit http://localhost:4173 to test PWA functionality"
    echo "Press Ctrl+C to stop the server"
    
    yarn preview
else
    echo "❌ Build failed!"
    exit 1
fi
