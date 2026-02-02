# 🎮 像素 3D 主页

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Three.js](https://img.shields.io/badge/Three.js-0.160.0-blue.svg)](https://threejs.org/)
[![纯 JavaScript](https://img.shields.io/badge/Pure-JavaScript-f7df1e.svg)]()
[![无构建工具](https://img.shields.io/badge/No-Build%20Tool-green.svg)]()

*一个使用 Three.js 构建的像素风格 3D 交互式主页 - 操控可爱的小狗探索体素世界*

[在线演示](#) | [English](./README.md) | [报告问题](../../issues)

</div>

---

## ✨ 特性

- 🎨 **像素艺术美学** - 迷人的低多边形体素风格，程序化纹理生成
- 🐕 **交互式角色** - 操控一只可爱的橙色小狗探索世界
- 🏛️ **多样建筑** - 教堂、风车、水塔、铁匠铺等独特建筑
- 🌅 **动态主题** - 实时切换日落和白天主题
- 🌐 **双语支持** - 无缝中英文切换
- ⚙️ **JSON 驱动** - 完全通过 JSON 文件配置 - 无需修改代码
- 📱 **响应式设计** - 适配各种屏幕尺寸
- 🚀 **零构建步骤** - 纯 ES6 模块直接在浏览器中加载

## 🎬 演示 & 截图

> **📸 截图即将推出！** 
> 
> 要添加实际的项目截图，请参考指南 [docs/screenshots/HOWTO.md](./docs/screenshots/HOWTO.md)

### 主视图（日落主题）

<div align="center">
  <img src="https://via.placeholder.com/1200x675/1a0f2e/d35400?text=像素3D主页+-+日落主题" alt="主视图 - 日落主题" width="800"/>
</div>

*默认的日落主题，温暖的橙色和紫色。点击地面任意位置移动可爱的橙色小狗角色。*

### 白天主题

<div align="center">
  <img src="https://via.placeholder.com/1200x675/4fa1e0/ffffff?text=像素3D主页+-+白天主题" alt="白天主题" width="800"/>
</div>

*明亮的日间主题，蓝色天空。踩在 ☀ 按钮上可在主题之间切换。*

### 互动建筑

<div align="center">
  <img src="https://via.placeholder.com/1200x675/2c3e50/ecf0f1?text=互动建筑" alt="互动建筑" width="800"/>
</div>

*探索多样的建筑类型：教堂、风车、水塔、铁匠铺、酒馆和警长办公室。每个建筑都会触发流畅的过渡动画。*

### UI 概览

<div align="center">
  <img src="https://via.placeholder.com/1200x675/120a1f/f1c40f?text=UI+概览" alt="UI 概览" width="800"/>
</div>

*简洁的像素艺术 UI，支持双语。踩在 文 按钮上可在中英文之间切换。*

---

### 📸 如何添加真实截图

用实际截图替换上方的占位图片：

1. **本地运行项目：**
   ```bash
   python3 -m http.server 8000
   # 打开 http://localhost:8000
   ```

2. **截取屏幕截图**，参考[此指南](./docs/screenshots/HOWTO.md)

3. **上传到 GitHub：**
   ```bash
   git add docs/screenshots/*.png
   git commit -m "docs: add project screenshots"
   git push
   ```

4. **更新 README** 中的图片路径指向您上传的截图

## 🚀 快速开始

### 环境要求

- 现代浏览器（Chrome、Firefox、Safari、Edge）
- Python 3 或 Node.js（用于本地 HTTP 服务器）

### 安装与运行

由于项目使用 ES6 模块，必须通过 HTTP 服务器运行（不能使用 `file://`）：

```bash
# 克隆仓库
git clone https://github.com/yourusername/pixel-3d-homepage.git
cd pixel-3d-homepage

# 方法一：使用 Python 3
python3 -m http.server 8000

# 方法二：使用 Node.js（先安装 http-server）
npm install
npm run serve

# 打开浏览器
# 访问 http://localhost:8000
```

**就是这样！**无需构建步骤，无需编译，无需转译。

## 🎮 操作说明

| 操作 | 说明 |
|--------|-------------|
| **鼠标点击** | 点击地面任意位置，小狗会移动到该位置 |
| **靠近建筑** | 靠近建筑会看到标签高亮显示 |
| **进入建筑** | 走到非常近的位置触发过渡动画 |
| **左侧按钮（文）** | 切换中英文语言 |
| **右侧按钮（☀）** | 切换日落和白天主题 |

## 📁 项目结构

```
pixel-3d-homepage/
├── index.html              # 入口文件
├── css/                    # 样式表
│   ├── base.css           # CSS 变量和基础样式
│   ├── ui.css             # UI 组件
│   ├── loading.css        # 加载屏
│   └── transitions.css    # 过渡效果
├── js/                     # ES6 模块
│   ├── main.js            # 应用入口
│   ├── scene.js           # 场景管理器（核心逻辑）
│   ├── config-loader.js   # 配置加载器
│   ├── character.js       # 小狗角色模型
│   ├── building-generator.js # 建筑生成
│   ├── texture-factory.js # 程序化纹理生成
│   ├── audio-system.js    # Web Audio API 音效
│   └── particles.js       # 粒子系统
├── config/                 # JSON 配置
│   ├── site.json          # 网站内容（标题、文本）
│   ├── navigation.json    # 建筑定义
│   ├── theme.json         # 颜色主题
│   └── game.json          # 游戏参数
└── docs/                   # 文档
    ├── README.md          # 入门指南
    ├── configuration.md   # 配置指南
    └── AGENTS.md          # 开发指南
```

## ⚙️ 配置

所有内容由 JSON 文件驱动 - 无需修改代码即可自定义你的世界！

### 添加新建筑

编辑 `config/navigation.json`：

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

**建筑类型：** `church`（教堂）、`windmill`（风车）、`watertower`（水塔）、`forge`（铁匠铺）、`sheriff`（警长办公室）、`saloon`（酒馆）

### 修改主题颜色

编辑 `config/theme.json`：

```json
{
  "sunset": {
    "skyTop": "0x120a1f",
    "sun": "0xffaa00",
    "light": "0xffaa33"
  }
}
```

### 修改 UI 文本

编辑 `config/site.json`：

```json
{
  "strings": {
    "zh": {
      "title": "你的标题"
    }
  }
}
```

### 调整游戏参数

编辑 `config/game.json` 可以调整世界大小、相机位置、交互距离、粒子效果等。

📖 **完整配置指南：** [docs/configuration.md](./docs/configuration.md)

## 🛠️ 技术栈

- **[Three.js](https://threejs.org/)** (0.160.0) - 3D 图形渲染
- **Web Audio API** - 程序化音效
- **ES6 模块** - 原生浏览器模块加载
- **Canvas API** - 程序化纹理生成
- **纯 JavaScript** - 无框架，无构建工具

## 🌐 浏览器兼容性

| 浏览器 | 版本 | 状态 |
|---------|---------|--------|
| Chrome / Edge | 最新版 | ✅ 完全支持 |
| Firefox | 最新版 | ✅ 完全支持 |
| Safari | 最新版 | ✅ 完全支持 |
| 移动浏览器 | 最新版 | ⚠️ 有限支持（性能） |

**要求：** 支持 ES6 模块，WebGL 1.0+

## 📦 部署

这是一个**静态站点** - 可以部署到任何地方！

### GitHub Pages

```bash
# 在仓库设置中启用 GitHub Pages
# 指向 main 分支，根目录
```

### Vercel / Netlify

只需连接您的仓库 - 零配置即可！

### 自定义服务器

将所有文件上传到任何可以提供静态 HTML 服务的 Web 服务器。

## 🎨 架构亮点

- **无构建系统** - 通过 import maps 直接加载 ES6 模块
- **程序化生成** - 所有纹理在运行时使用 Canvas API 生成
- **配置驱动** - 内容与代码分离，便于自定义
- **模块化设计** - 每个 JS 文件都是独立的模块
- **性能优化** - 材质重用、高效几何体、限制像素比

## 🤝 贡献

欢迎贡献！请随时提交 Pull Request。

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

**开发指南：** [docs/AGENTS.md](./docs/AGENTS.md)

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件。

## 🙏 致谢

- 灵感来自像素艺术和体素游戏美学
- 使用出色的 [Three.js](https://threejs.org/) 库构建
- 像素字体：[VT323](https://fonts.google.com/specimen/VT323) 来自 Google Fonts

## 📧 联系方式

项目链接：[https://github.com/yourusername/pixel-3d-homepage](https://github.com/yourusername/pixel-3d-homepage)

---

<div align="center">

**用 ❤️ 和 Three.js 制作**

*如果这个项目对你有帮助，请给它一个 ⭐！*

</div>
