/**
 * 配置加载器
 * 负责异步加载所有 JSON 配置文件
 */

export class ConfigLoader {
    constructor() {
        this.config = {
            site: null,
            navigation: null,
            theme: null,
            game: null
        };
    }

    /**
     * 加载所有配置文件
     * @returns {Promise<Object>} 包含所有配置的对象
     */
    async loadAll() {
        try {
            const [site, navigation, theme, game] = await Promise.all([
                this.loadJSON('./config/site.json'),
                this.loadJSON('./config/navigation.json'),
                this.loadJSON('./config/theme.json'),
                this.loadJSON('./config/game.json')
            ]);

            this.config = { site, navigation, theme, game };
            return this.config;
        } catch (error) {
            console.error('配置加载失败:', error);
            throw error;
        }
    }

    /**
     * 加载单个 JSON 文件
     * @param {string} path - JSON 文件路径
     * @returns {Promise<Object>} 解析后的 JSON 对象
     */
    async loadJSON(path) {
        const response = await fetch(path);
        if (!response.ok) {
            throw new Error(`无法加载配置文件: ${path}`);
        }
        return await response.json();
    }

    /**
     * 获取配置
     * @returns {Object} 所有配置对象
     */
    getConfig() {
        return this.config;
    }
}
