/**
 * 纹理工厂
 * 用于生成各种程序化纹理
 */

import * as THREE from 'three';

export const TextureFactory = {
    /**
     * 创建 Canvas 用于绘制纹理
     * @param {number} size - Canvas 尺寸
     * @returns {Object} 包含 canvas 和 context 的对象
     */
    createCanvas(size = 1024) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        return { canvas, ctx: canvas.getContext('2d') };
    },

    /**
     * 生成沙地纹理
     * @returns {THREE.CanvasTexture} 沙地纹理
     */
    getSandTexture() {
        const { canvas, ctx } = this.createCanvas(2048);
        ctx.fillStyle = '#e6bf83';
        ctx.fillRect(0, 0, 2048, 2048);

        // 网格
        ctx.strokeStyle = '#d4ac73';
        ctx.lineWidth = 2;
        const gridSize = 64;
        for (let i = 0; i <= 2048; i += gridSize) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 2048); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(2048, i); ctx.stroke();
        }

        // 噪点
        for(let i=0; i<150000; i++) {
            ctx.fillStyle = Math.random() > 0.5 ? '#f0d1a0' : '#c9a063';
            const x = Math.random() * 2048;
            const y = Math.random() * 2048;
            const s = Math.random() * 3;
            ctx.fillRect(x, y, s, s);
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(6, 6);
        tex.anisotropy = 16;
        return tex;
    },

    /**
     * 生成按钮表面纹理
     * @param {string} type - 按钮类型 ('lang' 或 'time')
     * @returns {THREE.CanvasTexture} 按钮纹理
     */
    getButtonSurfaceTexture(type) {
        const { canvas, ctx } = this.createCanvas(512);

        const bgColor = '#3e2723';
        const fgColor = '#ffffff';

        // 填充背景
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, 512, 512);

        // 内边框
        ctx.beginPath();
        ctx.arc(256, 256, 230, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 15;
        ctx.stroke();

        // 绘制图标
        ctx.fillStyle = fgColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (type === 'lang') {
            // 语言按钮：绘制 "文" 字
            ctx.font = 'bold 300px "Courier New", monospace';
            ctx.fillText("文", 256, 260);
        } else {
            // 时间按钮：绘制太阳图标
            ctx.font = '260px sans-serif';
            ctx.fillText("☀", 256, 270);
        }

        const tex = new THREE.CanvasTexture(canvas);
        return tex;
    },

    /**
     * 生成木纹理
     * @returns {THREE.CanvasTexture} 木纹理
     */
    getWoodTexture() {
        const { canvas, ctx } = this.createCanvas(1024);
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(0, 0, 1024, 1024);
        const plankH = 128;
        for(let y=0; y<1024; y+=plankH) {
            ctx.fillStyle = Math.random() > 0.5 ? '#5d4037' : '#6d4c41';
            ctx.fillRect(0, y, 1024, plankH);
            ctx.strokeStyle = '#3e2723';
            ctx.lineWidth = 2;
            for(let k=0; k<10; k++) {
                ctx.beginPath();
                const ly = y + Math.random() * plankH;
                ctx.moveTo(0, ly);
                ctx.bezierCurveTo(300, ly + Math.random()*30, 700, ly - Math.random()*30, 1024, ly);
                ctx.stroke();
            }
            ctx.strokeStyle = '#281a16';
            ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
        }
        const tex = new THREE.CanvasTexture(canvas);
        tex.anisotropy = 16;
        return tex;
    },

    /**
     * 生成白色木纹理（用于教堂）
     * @returns {THREE.CanvasTexture} 白色木纹理
     */
    getWhiteWoodTexture() {
        const { canvas, ctx } = this.createCanvas(1024);
        ctx.fillStyle = '#eeeeee';
        ctx.fillRect(0, 0, 1024, 1024);
        // 细微木板
        ctx.fillStyle = '#e0e0e0';
        for(let y=0; y<1024; y+=64) {
            if(Math.random()>0.5) ctx.fillRect(0, y, 1024, 64);
            ctx.strokeStyle = '#cccccc';
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke();
        }
        const tex = new THREE.CanvasTexture(canvas);
        return tex;
    },

    /**
     * 生成砖块纹理
     * @param {string} colorHex - 砖块颜色
     * @returns {THREE.CanvasTexture} 砖块纹理
     */
    getBrickTexture(colorHex) {
        const { canvas, ctx } = this.createCanvas(1024);
        ctx.fillStyle = '#bdc3c7';
        ctx.fillRect(0, 0, 1024, 1024);
        const brickH = 128;
        const brickW = 256;
        for(let y=0; y<1024; y+=brickH) {
            const offset = (y/brickH % 2 === 0) ? 0 : brickW/2;
            for(let x=-brickW; x<1024; x+=brickW) {
                ctx.fillStyle = colorHex;
                ctx.fillRect(x + offset + 4, y + 4, brickW - 8, brickH - 8);
                ctx.fillStyle = "rgba(255,255,255,0.1)";
                ctx.fillRect(x + offset + 4, y + 4, brickW - 8, 10);
                ctx.fillStyle = "rgba(0,0,0,0.2)";
                ctx.fillRect(x + offset + 4, y + brickH - 14, brickW - 8, 10);
            }
        }
        const tex = new THREE.CanvasTexture(canvas);
        tex.anisotropy = 16;
        return tex;
    }
};

/**
 * 生成并导出所有纹理
 * @returns {Object} 包含所有纹理的对象
 */
export function createTextures() {
    return {
        sand: TextureFactory.getSandTexture(),
        wood: TextureFactory.getWoodTexture(),
        whiteWood: TextureFactory.getWhiteWoodTexture(),
        brickRed: TextureFactory.getBrickTexture('#c0392b'),
        brickBlue: TextureFactory.getBrickTexture('#2980b9'),
        brickGreen: TextureFactory.getBrickTexture('#27ae60'),
        brickGrey: TextureFactory.getBrickTexture('#7f8c8d'),
        btnLang: TextureFactory.getButtonSurfaceTexture('lang'),
        btnTime: TextureFactory.getButtonSurfaceTexture('time')
    };
}
