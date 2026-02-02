# 配置指南

本文档详细说明如何通过修改配置文件来自定义您的 Pixel 3D Homepage。

## 📋 目录

- [网站内容配置](#网站内容配置)
- [导航建筑配置](#导航建筑配置)
- [主题配色配置](#主题配色配置)
- [游戏参数配置](#游戏参数配置)

---

## 网站内容配置

**文件位置**：`config/site.json`

### 字符串配置

用于配置网站的所有文本内容，支持中英文双语。

```json
{
	"strings": {
		"en": {
			"title": "TEXTGUARD", // 主标题（英文）
			"subtitle": "The Frontier of Knowledge", // 副标题（英文）
			"hint": "CLICK ANYWHERE TO EXPLORE", // 提示文本（英文）
			"loading": "LOADING ", // 加载文本（英文）
			"teleport": "Teleporting to location" // 传送文本（英文）
		},
		"zh": {
			"title": "TextGuard", // 主标题（中文）
			"subtitle": "知识的边疆", // 副标题（中文）
			"hint": "点击地面进行探索", // 提示文本（中文）
			"loading": "正在进入 ", // 加载文本（中文）
			"teleport": "正在传送至目标地点" // 传送文本（中文）
		}
	},
	"loadingTexts": {
		"voxels": "GENERATING VOXELS...", // 加载阶段 1 文本
		"structures": "BUILDING STRUCTURES...", // 加载阶段 2 文本
		"character": "SUMMONING DOG...", // 加载阶段 3 文本
		"ready": "READY." // 加载完成文本
	}
}
```

### 修改示例

**更改主标题**：

```json
"title": "MY AWESOME SITE"
```

**更改副标题**：

```json
"subtitle": "探索未知的世界"
```

---

## 导航建筑配置

**文件位置**：`config/navigation.json`

### 建筑配置说明

每个建筑都有以下属性：

```json
{
	"id": "about", // 唯一标识符
	"nameEn": "ABOUT", // 英文名称
	"nameZh": "关于", // 中文名称
	"x": -45, // X 坐标位置
	"z": -25, // Z 坐标位置
	"color": "0xffffff", // 建筑颜色（十六进制）
	"type": "church", // 建筑类型
	"floors": 1, // 楼层数
	"url": "/about.html" // 跳转链接（进入建筑后跳转的页面）
}
```

> [!IMPORTANT]
> **url 字段**：当角色进入建筑并播放完过渡动画后（约 2.8 秒），会自动跳转到配置的 URL。可以是相对路径（如 `/about.html`）或绝对路径（如 `https://example.com`）。

### 建筑类型

支持以下建筑类型：

| 类型         | 说明       | 特点                     |
| ------------ | ---------- | ------------------------ |
| `church`     | 教堂       | 白色木质，带尖塔和十字架 |
| `windmill`   | 风车       | 带旋转叶片的塔状建筑     |
| `watertower` | 水塔       | 高架水箱结构             |
| `forge`      | 铁匠铺     | 开放式结构，带熔炉和铁砧 |
| `saloon`     | 酒馆       | 标准西部木质建筑         |
| `sheriff`    | 警长办公室 | 蓝色砖墙建筑             |
| `bank`       | 银行       | 红色砖墙建筑             |

### 位置坐标

- **X 轴**：左右位置（负值在左，正值在右）
- **Z 轴**：前后位置（负值在前，正值在后）
- **世界范围**：默认为 -110 到 110（可在 `game.json` 中修改）

### 添加新建筑

在 `buildings` 数组中添加新对象：

```json
{
	"buildings": [
		// ... 现有建筑
		{
			"id": "new-place",
			"nameEn": "NEW PLACE",
			"nameZh": "新地点",
			"x": 0,
			"z": 50,
			"color": "0xff6b6b",
			"type": "saloon",
			"floors": 2,
			"url": "/new-page.html"
		}
	]
}
```

### 删除建筑

从 `buildings` 数组中移除对应的对象即可。

### 修改建筑位置

调整 `x` 和 `z` 值：

```json
{
	"x": -60, // 调整为更靠左
	"z": 30 // 调整为更靠后
}
```

---

## 主题配色配置

**文件位置**：`config/theme.json`

### 主题结构

包含两个主题：`sunset`（日落）和 `day`（白天）

```json
{
	"sunset": {
		"skyTop": "0x120a1f", // 天空顶部颜色
		"skyBottom": "0x943b48", // 天空底部颜色（雾效颜色）
		"ground": "0xe0cda9", // 地面颜色
		"sun": "0xffaa00", // 太阳颜色
		"light": "0xffaa33", // 主光源颜色
		"ambient": "0x6a5acd", // 环境光颜色
		"shadow": "0x1a0f0a", // 阴影颜色
		"fogDensity": 0.005 // 雾效密度
	},
	"day": {
		// ... 白天主题配置
	}
}
```

### 颜色格式

- 使用字符串格式的十六进制颜色值
- 格式：`"0xRRGGBB"`
- 示例：`"0xff0000"` 为红色，`"0x00ff00"` 为绿色

### 调整雾效

修改 `fogDensity` 值：

- 更小的值（如 `0.002`）= 更清晰
- 更大的值（如 `0.01`）= 更朦胧

### 创建自定义主题

修改现有主题的颜色值即可：

```json
{
	"sunset": {
		"skyTop": "0x1a0f2e", // 深紫色天空
		"skyBottom": "0xff6b6b", // 粉红色雾
		"sun": "0xff4757", // 红色太阳
		"fogDensity": 0.008 // 更浓的雾
	}
}
```

---

## 游戏参数配置

**文件位置**：`config/game.json`

### 参数说明

```json
{
	"worldSize": 220, // 世界大小（边界限制）
	"dogSpeed": 0.2, // 狗的移动速度（已弃用，现在由代码控制）
	"bloomThreshold": 0.85, // Bloom 效果阈值
	"bloomStrength": 0.25, // Bloom 效果强度
	"bloomRadius": 0.1, // Bloom 效果半径
	"cameraOffset": {
		"x": 0, // 摄像机 X 偏移
		"y": 65, // 摄像机高度
		"z": 85 // 摄像机 Z 偏移
	},
	"interactionDistance": {
		"hover": 15, // 建筑高亮距离
		"enter": 8 // 进入建筑距离
	},
	"followFactor": 0.6 // 摄像机跟随系数
}
```

### 调整摄像机视角

**更高的视角**：

```json
{
	"cameraOffset": {
		"x": 0,
		"y": 80, // 增加高度
		"z": 85
	}
}
```

**更远的距离**：

```json
{
	"cameraOffset": {
		"x": 0,
		"y": 65,
		"z": 100 // 增加距离
	}
}
```

### 调整交互距离

**更早高亮建筑**：

```json
{
	"interactionDistance": {
		"hover": 20, // 从 15 增加到 20
		"enter": 8
	}
}
```

**更容易进入建筑**：

```json
{
	"interactionDistance": {
		"hover": 15,
		"enter": 12 // 从 8 增加到 12
	}
}
```

### 调整 Bloom 效果

**更强的发光效果**：

```json
{
	"bloomStrength": 0.5, // 增加强度
	"bloomRadius": 0.2 // 增加半径
}
```

**减少发光效果**：

```json
{
	"bloomStrength": 0.1, // 减少强度
	"bloomThreshold": 0.95 // 提高阈值（只有更亮的才发光）
}
```

---

## 🎨 配置技巧

### 1. 测试配置

修改配置文件后，刷新浏览器即可看到效果。建议：

- 一次只修改一个配置项
- 保留原始值的备份
- 使用浏览器开发者工具查看可能的错误

### 2. 颜色选择

使用在线颜色选择器（如 [color-hex.com](https://www.color-hex.com/)）选择颜色，然后：

1. 获取十六进制颜色值（如 `#FF6B6B`）
2. 转换为配置格式：`"0xFF6B6B"`（将 `#` 替换为 `0x`）

### 3. 建筑布局

建议的建筑布局：

- 将重要内容放在前方（Z 值较小）
- 保持建筑之间至少 20 单位的距离
- 避免在中心区域 (-25 到 25) 放置太多建筑

### 4. JSON 格式

⚠️ **注意事项**：

- 确保 JSON 格式正确（使用 [jsonlint.com](https://jsonlint.com/) 验证）
- 不要在最后一项后添加逗号
- 字符串必须使用双引号
- 数值不需要引号

---

## 🐛 常见问题

### 配置不生效？

1. 检查 JSON 格式是否正确
2. 清除浏览器缓存后刷新
3. 查看浏览器控制台是否有错误

### 建筑位置不对？

- 检查 X 和 Z 坐标是否在世界范围内（-110 到 110）
- 确认没有与其他建筑重叠

### 颜色显示异常？

- 确保使用正确的格式：`"0xRRGGBB"`
- 颜色值必须是字符串（带引号）

---

**需要更多帮助？** 查看主 [README](./README.md) 或提交 Issue。
