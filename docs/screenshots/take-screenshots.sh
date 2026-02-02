#!/bin/bash

# Screenshot Helper Script for Pixel 3D Homepage
# This script helps you capture screenshots for the README

echo "📸 Pixel 3D Homepage - Screenshot Helper"
echo "========================================"
echo ""

# Check if server is running
if ! curl -s http://localhost:8000 > /dev/null 2>&1; then
    echo "⚠️  Server not running. Starting HTTP server..."
    echo ""
    echo "Run this command in another terminal:"
    echo "  python3 -m http.server 8000"
    echo ""
    echo "Then run this script again."
    exit 1
fi

echo "✅ Server is running at http://localhost:8000"
echo ""

# Create screenshots directory if it doesn't exist
mkdir -p docs/screenshots

echo "📋 Instructions for taking screenshots:"
echo ""
echo "1. Open http://localhost:8000 in your browser"
echo "2. Wait for the loading screen to disappear (3-5 seconds)"
echo "3. Take the following screenshots:"
echo ""
echo "   🌅 main-view.png"
echo "      - Default sunset theme view"
echo "      - Show the dog, buildings, and environment"
echo "      - Resolution: 1920x1080 or higher"
echo ""
echo "   ☀️  theme-day.png"
echo "      - Click the right button (☀) to switch to day theme"
echo "      - Capture the bright blue sky view"
echo ""
echo "   🏛️  buildings.png"
echo "      - Move close to buildings to highlight labels"
echo "      - Show diverse building types"
echo ""
echo "   🎨 ui-overview.png"
echo "      - Capture full UI with title, subtitle, controls"
echo ""
echo "4. Save screenshots to: docs/screenshots/"
echo ""
echo "💡 Tips:"
echo "   - Use browser DevTools (F12) to set viewport to 1920x1080"
echo "   - Take full-page screenshots (not just visible area)"
echo "   - Ensure 3D scene is fully rendered before capturing"
echo ""
echo "🔍 After capturing, verify:"
echo "   ls -lh docs/screenshots/"
echo ""
