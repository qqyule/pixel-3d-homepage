# AGENTS.md - Pixel 3D Homepage Development Guide

## Project Overview

This is a **pure JavaScript** pixel-style 3D interactive homepage built with **Three.js**. No build system, no TypeScript, no testing framework - just ES6 modules loaded directly in the browser.

**Tech Stack:**
- Three.js 0.160.0 (via CDN)
- Vanilla JavaScript (ES6 modules)
- Web Audio API
- Pure CSS

**Language:** Chinese comments and documentation (with English UI support)

---

## Running the Project

### Development Server

**Required:** Must use HTTP server (not `file://`) due to ES6 module restrictions.

```bash
# Python 3
python3 -m http.server 8000

# Node.js
npx http-server -p 8000
```

Then visit: `http://localhost:8000`

### No Build Commands

**There are NO build, lint, or test commands.** This is a static site with no build pipeline.

- ❌ No `npm install`
- ❌ No `npm run build`
- ❌ No `npm test`
- ✅ Just run a local HTTP server

---

## Project Structure

```
pixel-3D-homepage/
├── index.html              # Entry point
├── css/                    # Styles (no preprocessor)
│   ├── base.css           # Base styles
│   ├── ui.css             # UI components
│   ├── loading.css        # Loading screen
│   └── transitions.css    # Transitions
├── js/                     # ES6 modules
│   ├── main.js            # Entry point
│   ├── config-loader.js   # Config loader
│   ├── scene.js           # Scene manager (main logic)
│   ├── texture-factory.js # Procedural textures
│   ├── audio-system.js    # Web Audio API
│   ├── character.js       # Dog character
│   ├── particles.js       # Particle system
│   └── building-generator.js # Building generation
├── config/                 # JSON configuration
│   ├── site.json          # Site content
│   ├── navigation.json    # Building data
│   ├── theme.json         # Color themes
│   └── game.json          # Game parameters
└── docs/                   # Documentation
    ├── README.md
    └── configuration.md
```

---

## Code Style Guidelines

### File Organization

**Naming Conventions:**
- JavaScript files: `kebab-case.js` (e.g., `audio-system.js`, `building-generator.js`)
- CSS files: `kebab-case.css`
- Config files: `kebab-case.json`

**Module Structure:**
Each `.js` file starts with a JSDoc header:

```javascript
/**
 * 模块名称
 * 模块功能描述
 */
```

### Import/Export Patterns

**ES6 Named Imports (Consistent Pattern):**

```javascript
// Standard pattern - named imports from Three.js
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';

// Local modules - named exports
import { AudioSystem } from './audio-system.js';
import { createDog } from './character.js';
```

**CRITICAL:** Always include `.js` extension in relative imports.

**Export Patterns:**

```javascript
// Classes - named export
export class ConfigLoader { }
export class SceneManager { }

// Functions - named export
export function createDog(scene) { }
export function createParticles(scene) { }

// Objects - named export
export const AudioSystem = { };
```

### Comments and Documentation

**Language:** Chinese for all comments and documentation.

```javascript
/**
 * 函数功能描述
 * @param {Type} paramName - 参数说明
 * @returns {Type} 返回值说明
 */
function example(paramName) { }

// 单行注释用中文
const variable = value;
```

**Exception:** JSDoc type annotations use English (e.g., `THREE.Scene`, `Object`, `Array`).

### Variable Naming

**Language:** English variable names, Chinese comments.

```javascript
// ✅ Good
const dogGroup = new THREE.Group();        // 狗角色组
const navBuildings = [];                   // 导航建筑数组

// ❌ Bad - don't use Chinese variable names
const 狗组 = new THREE.Group();
```

**Naming Style:**
- Variables: `camelCase`
- Constants: `camelCase` (not `SCREAMING_SNAKE_CASE`)
- Classes: `PascalCase`
- Functions: `camelCase`

### Three.js Patterns

**Object Creation:**

```javascript
// Standard pattern
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// Group pattern
const group = new THREE.Group();
group.position.set(x, y, z);
group.add(mesh1, mesh2);
scene.add(group);
```

**Material Conventions:**

```javascript
// Use descriptive suffixes
const furMat = new THREE.MeshStandardMaterial({ ... });
const woodMat = new THREE.MeshStandardMaterial({ ... });
const glassMat = new THREE.MeshStandardMaterial({ ... });

// Geometry suffix
const dogBody = new THREE.Mesh(new THREE.BoxGeometry(...), furMat);
```

### Error Handling

**Pattern:** Try-catch with console.error and user-facing alerts.

```javascript
try {
    const data = await loadData();
} catch (error) {
    console.error('数据加载失败:', error);
    alert('配置文件加载失败，请检查 config 目录是否存在所有必需的 JSON 文件。');
}
```

**NEVER:** Silent failures or empty catch blocks.

### Async/Await

**Preferred:** Use async/await over raw Promises.

```javascript
// ✅ Good
async function loadAll() {
    const [site, navigation, theme, game] = await Promise.all([
        this.loadJSON('./config/site.json'),
        this.loadJSON('./config/navigation.json'),
        this.loadJSON('./config/theme.json'),
        this.loadJSON('./config/game.json')
    ]);
    return { site, navigation, theme, game };
}

// ❌ Avoid - raw promises
function loadAll() {
    return Promise.all([...]).then(results => { });
}
```

---

## Configuration System

**All content is JSON-driven.** Never hardcode text, URLs, or game parameters.

**Access Pattern:**

```javascript
// In SceneManager
this.config.game.worldSize
this.config.theme[this.currentTheme].skyTop
this.config.site.strings[this.currentLang].title
this.config.navigation.buildings
```

**When adding features:**
1. Add config to appropriate JSON file
2. Access via `this.config.*`
3. Never hardcode values

---

## Common Patterns

### Animation Loop

```javascript
animate() {
    requestAnimationFrame(() => this.animate());
    
    const delta = this.clock.getDelta();
    const now = Date.now();
    
    // Update logic here
    
    this.composer.render();  // Use composer, not renderer.render()
}
```

### Event Listeners

```javascript
setupEventListeners() {
    window.addEventListener('resize', () => this.onWindowResize(), false);
    document.addEventListener('mousedown', (e) => this.onMouseDown(e), false);
}
```

### DOM Manipulation

```javascript
// Standard pattern - cache selectors
const screen = document.getElementById('loading-screen');
screen.style.opacity = 0;

// For dynamic content
document.getElementById('main-title').innerText = strings.title;
```

---

## Important Constraints

### No TypeScript

This is pure JavaScript. Do NOT add:
- `.ts` files
- `tsconfig.json`
- Type annotations (except JSDoc)

### No Testing

There is no testing framework. Do NOT add:
- Test files
- Testing libraries
- Test commands

### No Build Tools

Do NOT add:
- `package.json` (except for dev server tools)
- `webpack.config.js`
- `vite.config.js`
- Babel configuration

### Browser Loading

**Module loading happens in the browser via import maps:**

```html
<script type="importmap">
{
    "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
    }
}
</script>
```

---

## Common Tasks

### Adding a New Building

1. Edit `config/navigation.json` - add building data
2. Building types: `church`, `windmill`, `watertower`, `forge`, `sheriff`, `saloon`
3. The `building-generator.js` handles rendering automatically

### Changing Theme Colors

1. Edit `config/theme.json`
2. Colors: hex string format `"0xRRGGBB"`
3. Themes: `sunset` and `day`

### Adding UI Text

1. Edit `config/site.json`
2. Add both English and Chinese versions
3. Access via `this.config.site.strings[this.currentLang]`

### Modifying Character

1. Edit `js/character.js`
2. Follow the box geometry pattern
3. Use `THREE.Group()` for hierarchical structures

---

## Debugging

### Browser Console

**Always check:**
```javascript
console.log('配置加载成功:', config);
console.error('场景初始化失败:', error);
```

### Common Issues

**Module not found:**
- Check `.js` extension in import
- Verify file exists
- Ensure HTTP server is running

**CORS errors:**
- Must use HTTP server, not `file://`

**Three.js errors:**
- Check import map in `index.html`
- Verify CDN is accessible

---

## Performance Notes

**Renderer settings (do not change):**

```javascript
this.renderer = new THREE.WebGLRenderer({
    antialias: false,           // Disabled for pixel aesthetic
    powerPreference: "high-performance",
    stencil: false,
    depth: true
});
this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));  // Cap at 2
```

**Post-processing:** Uses EffectComposer with UnrealBloomPass for glow effect.

---

## Final Notes

- **Static Site:** No server-side code, can deploy anywhere
- **Pure JavaScript:** No transpilation needed
- **JSON-Driven:** All content configurable without code changes
- **Pixel Aesthetic:** Low-poly geometry with `flatShading: true`
- **Chinese Codebase:** Comments and docs in Chinese, code in English
