# 🎮 Pixel 3D Homepage

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Three.js](https://img.shields.io/badge/Three.js-0.160.0-blue.svg)](https://threejs.org/)
[![Pure JavaScript](https://img.shields.io/badge/Pure-JavaScript-f7df1e.svg)]()
[![No Build Tool](https://img.shields.io/badge/No-Build%20Tool-green.svg)]()

*An interactive pixel-style 3D homepage built with Three.js - featuring a cute dog exploring a voxel world*

[Live Demo](#) | [中文文档](./README.zh-CN.md) | [Report Bug](../../issues)

</div>

---

## ✨ Features

- 🎨 **Pixel Art Aesthetic** - Charming low-poly voxel style with procedural textures
- 🐕 **Interactive Character** - Control an adorable orange dog exploring the world
- 🏛️ **Diverse Buildings** - Church, windmill, water tower, forge, and more unique structures
- 🌅 **Dynamic Themes** - Switch between sunset and day themes in real-time
- 🌐 **Bilingual Support** - Seamless English/Chinese language switching
- ⚙️ **JSON-Driven** - Fully configurable via JSON files - no code changes needed
- 📱 **Responsive Design** - Adapts to various screen sizes
- 🚀 **Zero Build Step** - Pure ES6 modules loaded directly in the browser

## 🎬 Demo & Screenshots

> **📸 Screenshots Coming Soon!** 
> 
> To add actual project screenshots, follow the guide in [docs/screenshots/HOWTO.md](./docs/screenshots/HOWTO.md)

### Main View (Sunset Theme)

<div align="center">
  <img src="https://via.placeholder.com/1200x675/1a0f2e/d35400?text=Pixel+3D+Homepage+-+Sunset+Theme" alt="Main View - Sunset Theme" width="800"/>
</div>

*The default sunset theme with warm orange and purple colors. Click anywhere on the ground to move the adorable orange dog character.*

### Day Theme

<div align="center">
  <img src="https://via.placeholder.com/1200x675/4fa1e0/ffffff?text=Pixel+3D+Homepage+-+Day+Theme" alt="Day Theme" width="800"/>
</div>

*Bright daytime theme with blue sky. Switch between themes by stepping on the ☀ button.*

### Interactive Buildings

<div align="center">
  <img src="https://via.placeholder.com/1200x675/2c3e50/ecf0f1?text=Interactive+Buildings" alt="Interactive Buildings" width="800"/>
</div>

*Explore diverse building types: Church, Windmill, Water Tower, Forge, Saloon, and Sheriff's Office. Each building triggers smooth transitions.*

### UI Overview

<div align="center">
  <img src="https://via.placeholder.com/1200x675/120a1f/f1c40f?text=UI+Overview" alt="UI Overview" width="800"/>
</div>

*Clean pixel-art UI with bilingual support. Switch between English and Chinese by stepping on the 文 button.*

---

### 📸 How to Add Real Screenshots

Replace the placeholder images above with actual screenshots:

1. **Run the project locally:**
   ```bash
   python3 -m http.server 8000
   # Open http://localhost:8000
   ```

2. **Take screenshots** following [this guide](./docs/screenshots/HOWTO.md)

3. **Upload to GitHub:**
   ```bash
   git add docs/screenshots/*.png
   git commit -m "docs: add project screenshots"
   git push
   ```

4. **Update README** image paths to point to your uploaded screenshots

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3 or Node.js (for local HTTP server)

### Installation & Running

Since this project uses ES6 modules, it must be served via HTTP (not `file://`):

```bash
# Clone the repository
git clone https://github.com/yourusername/pixel-3d-homepage.git
cd pixel-3d-homepage

# Option 1: Python 3
python3 -m http.server 8000

# Option 2: Node.js (install http-server first)
npm install
npm run serve

# Open your browser
# Navigate to http://localhost:8000
```

**That's it!** No build step, no compilation, no transpilation required.

## 🎮 Controls

| Action | Description |
|--------|-------------|
| **Mouse Click** | Click anywhere on the ground to move the dog to that location |
| **Approach Buildings** | Get close to buildings to see their labels highlight |
| **Enter Buildings** | Walk very close to trigger a transition animation |
| **Left Button (文)** | Toggle between English and Chinese languages |
| **Right Button (☀)** | Switch between sunset and day themes |

## 📁 Project Structure

```
pixel-3d-homepage/
├── index.html              # Entry point
├── css/                    # Stylesheets
│   ├── base.css           # CSS variables & base styles
│   ├── ui.css             # UI components
│   ├── loading.css        # Loading screen
│   └── transitions.css    # Transition effects
├── js/                     # ES6 modules
│   ├── main.js            # Application entry
│   ├── scene.js           # Scene manager (core logic)
│   ├── config-loader.js   # Configuration loader
│   ├── character.js       # Dog character model
│   ├── building-generator.js # Building generation
│   ├── texture-factory.js # Procedural texture generation
│   ├── audio-system.js    # Web Audio API sound effects
│   └── particles.js       # Particle system
├── config/                 # JSON configuration
│   ├── site.json          # Site content (titles, text)
│   ├── navigation.json    # Building definitions
│   ├── theme.json         # Color themes
│   └── game.json          # Game parameters
└── docs/                   # Documentation
    ├── README.md          # Getting started
    ├── configuration.md   # Configuration guide
    └── AGENTS.md          # Development guide
```

## ⚙️ Configuration

All content is driven by JSON files - customize your world without touching code!

### Add a New Building

Edit `config/navigation.json`:

```json
{
  "buildings": [
    {
      "id": "my-building",
      "nameEn": "MY PLACE",
      "nameZh": "我的地方",
      "x": 0,
      "z": 50,
      "color": "0xff0000",
      "type": "church",
      "floors": 1,
      "url": "/my-page.html"
    }
  ]
}
```

**Building types:** `church`, `windmill`, `watertower`, `forge`, `sheriff`, `saloon`

### Change Theme Colors

Edit `config/theme.json`:

```json
{
  "sunset": {
    "skyTop": "0x120a1f",
    "sun": "0xffaa00",
    "light": "0xffaa33"
  }
}
```

### Modify UI Text

Edit `config/site.json`:

```json
{
  "strings": {
    "en": {
      "title": "YOUR TITLE"
    }
  }
}
```

### Adjust Game Parameters

Edit `config/game.json` to tweak world size, camera position, interaction distances, particle effects, and more.

📖 **Full configuration guide:** [docs/configuration.md](./docs/configuration.md)

## 🛠️ Tech Stack

- **[Three.js](https://threejs.org/)** (0.160.0) - 3D graphics rendering
- **Web Audio API** - Procedural sound effects
- **ES6 Modules** - Native browser module loading
- **Canvas API** - Procedural texture generation
- **Pure JavaScript** - No frameworks, no build tools

## 🌐 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome / Edge | Latest | ✅ Fully Supported |
| Firefox | Latest | ✅ Fully Supported |
| Safari | Latest | ✅ Fully Supported |
| Mobile Browsers | Latest | ⚠️ Limited (performance) |

**Requirements:** ES6 module support, WebGL 1.0+

## 📦 Deployment

This is a **static site** - deploy anywhere!

### GitHub Pages

```bash
# Enable GitHub Pages in repository settings
# Point to main branch, root directory
```

### Vercel / Netlify

Simply connect your repository - zero configuration needed!

### Custom Server

Upload all files to any web server that can serve static HTML.

## 🎨 Architecture Highlights

- **No Build System** - Direct ES6 module loading via import maps
- **Procedural Generation** - All textures generated at runtime using Canvas API
- **Config-Driven** - Content separated from code for easy customization
- **Modular Design** - Each JS file is a self-contained module
- **Performance Optimized** - Material reuse, efficient geometry, capped pixel ratio

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

**Development Guide:** [docs/AGENTS.md](./docs/AGENTS.md)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by pixel art and voxel game aesthetics
- Built with the amazing [Three.js](https://threejs.org/) library
- Pixel font: [VT323](https://fonts.google.com/specimen/VT323) from Google Fonts

## 📧 Contact

Project Link: [https://github.com/yourusername/pixel-3d-homepage](https://github.com/yourusername/pixel-3d-homepage)

---

<div align="center">

**Made with ❤️ using Three.js**

*If you found this project helpful, please consider giving it a ⭐!*

</div>
