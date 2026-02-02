/**
 * 主入口文件
 * 负责加载配置并初始化整个应用
 */

import { ConfigLoader } from './config-loader.js';
import { createTextures } from './texture-factory.js';
import { SceneManager } from './scene.js';

// 全局配置对象
let config = null;
let sceneManager = null;

/**
 * 启动加载流程
 */
async function startLoading() {
    const bar = document.getElementById('progress-bar');
    const status = document.getElementById('loading-status');
    const screen = document.getElementById('loading-screen');
    const hint = document.getElementById('hint');

    let progress = 0;

    // 模拟加载进度
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 5;
        if (progress > 100) progress = 100;

        bar.style.width = progress + '%';

        // 更新加载状态文本
        if (progress < 30) status.innerText = config?.site.loadingTexts.voxels || "GENERATING VOXELS...";
        else if (progress < 60) status.innerText = config?.site.loadingTexts.structures || "BUILDING STRUCTURES...";
        else if (progress < 90) status.innerText = config?.site.loadingTexts.character || "SUMMONING DOG...";
        else status.innerText = config?.site.loadingTexts.ready || "READY.";

        if (progress === 100) {
            clearInterval(loadingInterval);
            setTimeout(async () => {
                // 初始化场景
                await initScene();
                
                // 淡出加载屏
                screen.style.opacity = 0;
                setTimeout(() => {
                    screen.style.display = 'none';
                    hint.style.opacity = 1; // 显示提示
                }, 1000);
            }, 500);
        }
    }, 50);
}

/**
 * 初始化场景
 */
async function initScene() {
    try {
        // 生成纹理
        const textures = createTextures();
        
        // 创建场景管理器并初始化
        sceneManager = new SceneManager(config, textures);
        sceneManager.init();
        
    } catch (error) {
        console.error('场景初始化失败:', error);
    }
}

/**
 * 应用入口
 */
async function main() {
    try {
        // 加载配置
        const loader = new ConfigLoader();
        config = await loader.loadAll();
        
        console.log('配置加载成功:', config);
        
        // 启动加载动画
        startLoading();
        
    } catch (error) {
        console.error('应用启动失败:', error);
        alert('配置文件加载失败，请检查 config 目录是否存在所有必需的 JSON 文件。');
    }
}

// 页面加载完成后启动
window.onload = main;
