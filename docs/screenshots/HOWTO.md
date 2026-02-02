# How to Take Screenshots for README

This guide helps you capture professional screenshots of the Pixel 3D Homepage project.

## Quick Start

1. **Run the screenshot helper:**
   ```bash
   ./docs/screenshots/take-screenshots.sh
   ```

2. **Follow the on-screen instructions**

## Manual Method

### Step 1: Start the Server

```bash
python3 -m http.server 8000
```

Keep this terminal open.

### Step 2: Open Browser DevTools

1. Open http://localhost:8000 in **Chrome** or **Edge**
2. Press `F12` to open DevTools
3. Click **Device Toolbar** (Ctrl+Shift+M or Cmd+Shift+M)
4. Set viewport to **1920 x 1080**

### Step 3: Wait for Loading

- Wait for the loading screen to fade out completely
- You should see the 3D scene with the dog and buildings
- If screen is black, wait a few more seconds

### Step 4: Capture Screenshots

#### 1. main-view.png (Sunset Theme - Default)

```
What to show:
✓ Dog character in the center
✓ Buildings in the background
✓ Sunset sky (orange/purple gradient)
✓ Ground with grid texture
✓ Particle effects (golden specks)
✓ UI elements (title at top)

How to capture:
- DevTools → Cmd+Shift+P (Chrome Command Menu)
- Type "screenshot"
- Select "Capture full size screenshot"
- Rename to: main-view.png
```

#### 2. theme-day.png (Day Theme)

```
What to show:
✓ Same scene but with day theme
✓ Blue sky
✓ Brighter colors

How to capture:
- Click the RIGHT button (☀ icon) in the scene
- Button is at position (15, 0, 15) in 3D space
- Alternatively, walk the dog to step on the button
- Wait for theme transition
- Capture screenshot
- Rename to: theme-day.png
```

#### 3. buildings.png (Building Close-up)

```
What to show:
✓ Multiple building types
✓ Highlighted building label
✓ Building details

How to capture:
- Click ground near a building to move dog closer
- Label will highlight when dog is near
- Adjust camera angle if needed
- Capture screenshot
- Rename to: buildings.png
```

#### 4. ui-overview.png (Full UI)

```
What to show:
✓ Main title "TEXTGUARD"
✓ Subtitle "The Frontier of Knowledge"
✓ Controls hint at bottom right
✓ Nav labels on buildings
✓ Full scene

How to capture:
- Ensure all UI elements are visible
- Good dog position in center
- Multiple building labels showing
- Capture screenshot
- Rename to: ui-overview.png
```

### Step 5: Save Screenshots

Move all screenshots to:
```
docs/screenshots/
```

### Step 6: Verify

```bash
ls -lh docs/screenshots/
```

You should see:
- main-view.png (≈100-500KB)
- theme-day.png (≈100-500KB)
- buildings.png (≈100-500KB)
- ui-overview.png (≈100-500KB)

## Tips

✅ **DO:**
- Use 1920x1080 or higher resolution
- Wait for full scene rendering
- Capture when particle effects are visible
- Show UI elements clearly
- Use PNG format

❌ **DON'T:**
- Capture before loading completes
- Use small viewport sizes
- Capture black/empty screens
- Over-compress images

## Troubleshooting

**Black screen?**
- Wait longer for scene to load
- Check browser console for errors
- Try refreshing the page

**Buildings not showing?**
- Scroll viewport to show more scene
- Wait for all assets to load

**Low quality?**
- Use full-size screenshot capture
- Increase viewport size
- Use PNG format (not JPEG)

## Alternative: Automated Screenshots

If you have Node.js installed:

```bash
npm install -g playwright
npx playwright codegen http://localhost:8000
```

This opens Playwright Inspector where you can:
1. Interact with the page
2. Generate screenshot commands
3. Run automated captures

---

**Need help?** Open an issue or see the main README for more info.
