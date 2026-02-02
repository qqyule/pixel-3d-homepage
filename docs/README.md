# Pixel 3D Homepage

一个使用 Three.js 构建的像素风格 3D 交互式主页，具有可爱的狗角色、多种建筑类型和完全可配置的内容系统。

## ✨ 特性

- 🎮 **3D 像素世界**：沉浸式的像素风格 3D 场景
- 🐕 **可爱角色**：控制一只橙色的狗探索世界
- 🏛️ **多种建筑**：教堂、风车、水塔、铁匠铺等独特建筑
- 🌅 **主题切换**：日落和白天两种主题模式
- 🌐 **双语支持**：中英文切换
- ⚙️ **完全可配置**：所有内容通过 JSON 文件配置
- 📱 **响应式设计**：适配各种屏幕尺寸

## 🚀 快速开始

### 本地运行

由于使用了 ES6 模块，需要通过 HTTP 服务器运行：

```bash
# 使用 Python 3
python3 -m http.server 8000

# 或使用 Node.js http-server
npx http-server -p 8000
```

然后在浏览器中访问 `http://localhost:8000`

### 部署

项目是纯静态网站，可以直接部署到任何静态托管服务：

- **GitHub Pages**
- **Vercel**
- **Netlify**
- **Cloudflare Pages**

只需将整个项目目录上传即可。

## 📁 项目结构

```
pixel-3D-homepage/
├── index.html              # 入口 HTML 文件
├── css/                    # 样式文件
│   ├── base.css           # 基础样式
│   ├── ui.css             # UI 组件样式
│   ├── loading.css        # 加载屏样式
│   └── transitions.css    # 过渡动画
├── js/                     # JavaScript 模块
│   ├── main.js            # 主入口
│   ├── config-loader.js   # 配置加载器
│   ├── scene.js           # 场景管理
│   ├── texture-factory.js # 纹理生成
│   ├── audio-system.js    # 音频系统
│   ├── character.js       # 角色系统
│   ├── particles.js       # 粒子效果
│   └── building-generator.js # 建筑生成
├── config/                 # 配置文件
│   ├── site.json          # 网站内容
│   ├── navigation.json    # 导航建筑
│   ├── theme.json         # 主题配色
│   └── game.json          # 游戏参数
└── docs/                   # 文档
    ├── README.md          # 本文件
    └── configuration.md   # 配置指南
```

## 🎮 交互说明

- **鼠标点击地面**：角色移动到目标位置
- **靠近建筑**：建筑标签高亮显示
- **进入建筑**：触发过渡动画（功能演示）
- **左侧按钮（文）**：切换中英文
- **右侧按钮（☀）**：切换日落/白天主题

## ⚙️ 配置说明

所有内容都可以通过修改 `config/` 目录下的 JSON 文件进行配置，无需修改代码。

详细的配置指南请查看 [配置文档](./docs/configuration.md)。

### 快速配置示例

**修改网站标题**：编辑 `config/site.json`

```json
{
	"strings": {
		"en": {
			"title": "YOUR TITLE"
		}
	}
}
```

**添加新建筑**：编辑 `config/navigation.json`

```json
{
	"buildings": [
		{
			"id": "new-building",
			"nameEn": "NEW PLACE",
			"nameZh": "新地点",
			"x": 0,
			"z": 50,
			"color": "0xff0000",
			"type": "church",
			"floors": 1
		}
	]
}
```

**调整主题颜色**：编辑 `config/theme.json`

```json
{
	"sunset": {
		"skyTop": "0x120a1f",
		"sun": "0xffaa00"
	}
}
```

## 🛠️ 技术栈

- **Three.js** - 3D 图形库
- **Web Audio API** - 音效系统
- **ES6 Modules** - 模块化架构
- **Pure JavaScript** - 无框架依赖

## 📝 浏览器兼容性

- Chrome/Edge (推荐)
- Firefox
- Safari

需要支持 ES6 模块和 WebGL 的现代浏览器。

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**提示**：查看 [配置指南](./docs/configuration.md) 了解如何自定义您的 3D 主页。
