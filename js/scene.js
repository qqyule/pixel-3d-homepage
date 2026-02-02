/**
 * 场景管理器
 * 负责管理 Three.js 场景、渲染、交互和动画
 */

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { AudioSystem } from './audio-system.js';
import { createDog } from './character.js';
import { createParticles, updateParticles } from './particles.js';
import { createNavBuildings, createEnvironmentDecorations } from './building-generator.js';

export class SceneManager {
    constructor(config, textures) {
        this.config = config;
        this.textures = textures;
        
        // Three.js 核心对象
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.composer = null;
        
        // 游戏对象
        this.dog = null;
        this.particles = null;
        this.navBuildings = [];
        this.interactiveButtons = [];
        this.groundMesh = null;
        this.sunLight = null;
        this.ambientLight = null;
        this.sunMesh = null;
        
        // 交互状态
        this.targetPosition = new THREE.Vector3();
        this.isMoving = false;
        this.isTransitioning = false;
        this.transitionTargetMesh = null;
        
        // 工具
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();
        this.clock = new THREE.Clock();
        
        // 状态
        this.currentTheme = 'sunset';
        this.currentLang = 'en';
        
        // 动画变量
        this.animTime = 0;
        this.stepTime = 0;
        this.lastBarkTime = 0;
    }

    /**
     * 初始化场景
     */
    init() {
        this.createScene();
        this.createLighting();
        this.createPostProcessing();
        this.createEnvironment();
        this.createGameObjects();
        this.setupEventListeners();
        this.animate();
    }

    /**
     * 创建基础场景
     */
    createScene() {
        const themeColors = this.config.theme[this.currentTheme];
        
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(parseInt(themeColors.skyTop));
        this.scene.fog = new THREE.FogExp2(parseInt(themeColors.skyBottom), themeColors.fogDensity);

        const gameConfig = this.config.game;
        this.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(gameConfig.cameraOffset.x, gameConfig.cameraOffset.y, gameConfig.cameraOffset.z);
        this.camera.lookAt(0, 0, 5);

        this.renderer = new THREE.WebGLRenderer({
            antialias: false,
            powerPreference: "high-performance",
            stencil: false,
            depth: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;
        document.getElementById('canvas-container').appendChild(this.renderer.domElement);
    }

    /**
     * 创建光照
     */
    createLighting() {
        const themeColors = this.config.theme[this.currentTheme];
        
        this.ambientLight = new THREE.HemisphereLight(parseInt(themeColors.ambient), 0x221133, 0.8);
        this.scene.add(this.ambientLight);

        this.sunLight = new THREE.DirectionalLight(parseInt(themeColors.light), 2.0);
        this.sunLight.position.set(-60, 50, -60);
        this.sunLight.castShadow = true;
        this.sunLight.shadow.mapSize.width = 4096;
        this.sunLight.shadow.mapSize.height = 4096;
        this.sunLight.shadow.camera.near = 0.5;
        this.sunLight.shadow.camera.far = 300;
        this.sunLight.shadow.camera.left = -120;
        this.sunLight.shadow.camera.right = 120;
        this.sunLight.shadow.camera.top = 120;
        this.sunLight.shadow.camera.bottom = -120;
        this.sunLight.shadow.bias = -0.0001;
        this.sunLight.shadow.normalBias = 0.02;
        this.scene.add(this.sunLight);

        const sunGeo = new THREE.SphereGeometry(20, 32, 32);
        const sunMat = new THREE.MeshBasicMaterial({ color: parseInt(themeColors.sun) });
        this.sunMesh = new THREE.Mesh(sunGeo, sunMat);
        this.sunMesh.position.copy(this.sunLight.position).multiplyScalar(1.5);
        this.scene.add(this.sunMesh);

        const rimLight = new THREE.DirectionalLight(0x4455ff, 0.6);
        rimLight.position.set(80, 20, 80);
        this.scene.add(rimLight);
    }

    /**
     * 创建后期处理
     */
    createPostProcessing() {
        const renderScene = new RenderPass(this.scene, this.camera);
        const bloomPass = new UnrealBloomPass(
            new THREE.Vector2(window.innerWidth, window.innerHeight),
            1.5, 0.4, 0.85
        );
        bloomPass.threshold = this.config.game.bloomThreshold;
        bloomPass.strength = this.config.game.bloomStrength;
        bloomPass.radius = this.config.game.bloomRadius;

        const outputPass = new OutputPass();
        this.composer = new EffectComposer(this.renderer);
        this.composer.addPass(renderScene);
        this.composer.addPass(bloomPass);
        this.composer.addPass(outputPass);
    }

    /**
     * 创建环境
     */
    createEnvironment() {
        // 地面
        const planeGeometry = new THREE.PlaneGeometry(600, 600);
        const planeMaterial = new THREE.MeshStandardMaterial({
            map: this.textures.sand,
            color: 0xffffff,
            roughness: 0.8,
            metalness: 0.1
        });
        this.groundMesh = new THREE.Mesh(planeGeometry, planeMaterial);
        this.groundMesh.rotation.x = -Math.PI / 2;
        this.groundMesh.receiveShadow = true;
        this.scene.add(this.groundMesh);

        // 环境装饰
        createEnvironmentDecorations(this.scene);
    }

    /**
     * 创建游戏对象
     */
    createGameObjects() {
        // 创建角色
        this.dog = createDog(this.scene);
        
        // 创建粒子
        this.particles = createParticles(this.scene, this.config.game.particles);
        
        // 创建导航建筑
        this.navBuildings = createNavBuildings(
            this.scene,
            this.config.navigation.buildings,
            this.textures
        );
        
        // 创建交互式按钮
        this.createInteractiveButtons();
    }

    /**
     * 创建交互式按钮
     */
    createInteractiveButtons() {
        const baseGeo = new THREE.CylinderGeometry(3, 3.5, 0.5, 32);
        const topGeo = new THREE.CylinderGeometry(2.5, 2.5, 0.5, 32);
        const capGeo = new THREE.CircleGeometry(2.5, 32);

        // 语言按钮
        const langBtnGroup = new THREE.Group();
        langBtnGroup.position.set(-15, 0, 15);
        
        const langBase = new THREE.Mesh(baseGeo, new THREE.MeshStandardMaterial({ color: 0x555555 }));
        const langTop = new THREE.Mesh(topGeo, new THREE.MeshStandardMaterial({ color: 0x3e2723 }));
        langTop.position.y = 0.4;
        langTop.castShadow = true;
        
        const langCap = new THREE.Mesh(capGeo, new THREE.MeshBasicMaterial({ map: this.textures.btnLang }));
        langCap.rotation.x = -Math.PI / 2;
        langCap.position.y = 0.26;
        langTop.add(langCap);

        langBtnGroup.add(langBase, langTop);
        this.scene.add(langBtnGroup);
        
        this.interactiveButtons.push({ 
            type: 'lang', 
            group: langBtnGroup, 
            plate: langTop, 
            baseY: 0.4, 
            pressed: false, 
            radius: 3 
        });

        // 时间按钮
        const timeBtnGroup = new THREE.Group();
        timeBtnGroup.position.set(15, 0, 15);
        
        const timeBase = new THREE.Mesh(baseGeo, new THREE.MeshStandardMaterial({ color: 0x555555 }));
        const timeTop = new THREE.Mesh(topGeo, new THREE.MeshStandardMaterial({ color: 0x3e2723 }));
        timeTop.position.y = 0.4;
        timeTop.castShadow = true;

        const timeCap = new THREE.Mesh(capGeo, new THREE.MeshBasicMaterial({ map: this.textures.btnTime }));
        timeCap.rotation.x = -Math.PI / 2;
        timeCap.position.y = 0.26;
        timeTop.add(timeCap);

        timeBtnGroup.add(timeBase, timeTop);
        this.scene.add(timeBtnGroup);

        this.interactiveButtons.push({ 
            type: 'time', 
            group: timeBtnGroup, 
            plate: timeTop, 
            baseY: 0.4, 
            pressed: false, 
            radius: 3 
        });
    }

    /**
     * 设置事件监听
     */
    setupEventListeners() {
        window.addEventListener('resize', () => this.onWindowResize(), false);
        document.addEventListener('mousedown', (e) => this.onMouseDown(e), false);
    }

    /**
     * 窗口大小调整
     */
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.composer.setSize(window.innerWidth, window.innerHeight);
    }

    /**
     * 鼠标点击事件
     */
    onMouseDown(event) {
        AudioSystem.initIfNeeded();

        if (this.isTransitioning) return;
        if (event.target.closest('button')) return;

        document.getElementById('hint').style.opacity = 0;

        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObject(this.groundMesh);

        if (intersects.length > 0) {
            this.targetPosition.copy(intersects[0].point);
            this.targetPosition.y = 0;
            this.targetPosition.x = THREE.MathUtils.clamp(
                this.targetPosition.x,
                -this.config.game.worldSize / 2,
                this.config.game.worldSize / 2
            );
            this.targetPosition.z = THREE.MathUtils.clamp(
                this.targetPosition.z,
                -this.config.game.worldSize / 2,
                this.config.game.worldSize / 2
            );
            this.dog.group.lookAt(this.targetPosition);
            this.isMoving = true;
        }
    }

    /**
     * 切换主题
     */
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'sunset' ? 'day' : 'sunset';
        const cfg = this.config.theme[this.currentTheme];

        this.scene.background.setHex(parseInt(cfg.skyTop));
        this.scene.fog.color.setHex(parseInt(cfg.skyBottom));
        this.scene.fog.density = cfg.fogDensity;

        this.ambientLight.color.setHex(parseInt(cfg.ambient));
        this.sunLight.color.setHex(parseInt(cfg.light));
        this.sunMesh.material.color.setHex(parseInt(cfg.sun));
    }

    /**
     * 切换语言
     */
    toggleLanguage() {
        this.currentLang = this.currentLang === 'en' ? 'zh' : 'en';
        const strings = this.config.site.strings[this.currentLang];

        document.getElementById('main-title').innerText = strings.title;
        document.getElementById('subtitle').innerText = strings.subtitle;
        document.getElementById('hint').innerText = strings.hint;

        this.navBuildings.forEach(item => {
            item.element.innerText = this.currentLang === 'en' ? item.data.nameEn : item.data.nameZh;
        });
    }

    /**
     * 检查按钮交互
     */
    checkButtons() {
        if (!this.dog) return;

        this.interactiveButtons.forEach(btn => {
            const dist = this.dog.group.position.distanceTo(btn.group.position);

            if (dist < btn.radius) {
                if (!btn.pressed) {
                    btn.pressed = true;
                    btn.plate.position.y = 0.1;
                    AudioSystem.playClick();

                    if (btn.type === 'lang') this.toggleLanguage();
                    if (btn.type === 'time') this.toggleTheme();
                }
            } else {
                if (btn.pressed && dist > btn.radius + 1) {
                    btn.pressed = false;
                    btn.plate.position.y = btn.baseY;
                }
            }
        });
    }

    /**
     * 进入建筑
     */
    enterBuilding(item) {
        this.isTransitioning = true;
        this.isMoving = false;
        this.transitionTargetMesh = item.mesh;
        AudioSystem.playEnter();

        const overlay = document.getElementById('transition-overlay');
        const loadText = document.getElementById('loading-text');
        const subText = overlay.querySelector('div:last-child');
        const strings = this.config.site.strings[this.currentLang];

        loadText.innerText = strings.loading + (this.currentLang === 'en' ? item.data.nameEn : item.data.nameZh);
        subText.innerText = strings.teleport;

        document.getElementById('ui-layer').style.opacity = '0';
        document.getElementById('main-title').style.opacity = '0';
        document.getElementById('subtitle').style.opacity = '0';
        document.getElementById('canvas-container').style.opacity = '0';
        
        // 延迟显示过渡屏
        setTimeout(() => { 
            overlay.classList.add('active'); 
            
            // 在过渡动画完成后跳转到配置的 URL
            if (item.data.url) {
                setTimeout(() => {
                    window.location.href = item.data.url;
                }, 2000); // 动画显示 2 秒后跳转
            }
        }, 800);
    }


    /**
     * 动画循环
     */
    animate() {
        requestAnimationFrame(() => this.animate());

        if (!this.dog) return;

        const delta = this.clock.getDelta();
        const now = Date.now();

        // 风车动画
        this.navBuildings.forEach(b => {
            if (b.data.type === 'windmill' && b.data.animObject) {
                b.data.animObject.rotation.z -= delta * 1;
            }
        });

        // 粒子动画
        updateParticles(this.particles);

        // 过渡动画
        if (this.isTransitioning && this.transitionTargetMesh) {
            const targetPos = new THREE.Vector3();
            this.transitionTargetMesh.getWorldPosition(targetPos);
            targetPos.y += 8;
            targetPos.z += 15;
            this.camera.position.lerp(targetPos, 0.04);
            const lookPos = new THREE.Vector3();
            this.transitionTargetMesh.getWorldPosition(lookPos);
            lookPos.y += 5;
            this.camera.lookAt(lookPos);
            this.composer.render();
            return;
        }

        // 检查按钮
        this.checkButtons();

        // 摄像机跟随
        const followFactor = this.config.game.followFactor;
        const targetCamX = (this.dog.group.position.x * followFactor) + this.config.game.cameraOffset.x;
        const targetCamZ = (this.dog.group.position.z * followFactor) + this.config.game.cameraOffset.z;

        this.camera.position.x += (targetCamX - this.camera.position.x) * 0.05;
        this.camera.position.z += (targetCamZ - this.camera.position.z) * 0.05;

        const lookTargetX = this.dog.group.position.x * 0.3;
        const lookTargetZ = this.dog.group.position.z * 0.3 + 5;
        this.camera.lookAt(lookTargetX, 0, lookTargetZ);

        // 角色移动
        if (this.isMoving) {
            const speed = 25 * delta;
            const dist = this.dog.group.position.distanceTo(this.targetPosition);

            if (dist > 0.5) {
                const dir = new THREE.Vector3().subVectors(this.targetPosition, this.dog.group.position).normalize();
                this.dog.group.position.add(dir.multiplyScalar(speed));

                this.animTime += delta * 15;
                this.dog.legs[0].rotation.x = Math.sin(this.animTime);
                this.dog.legs[1].rotation.x = Math.cos(this.animTime);
                this.dog.legs[2].rotation.x = Math.cos(this.animTime);
                this.dog.legs[3].rotation.x = Math.sin(this.animTime);

                this.dog.body.position.y = 1.8 + Math.abs(Math.sin(this.animTime * 2)) * 0.1;
                this.dog.head.position.y = 2.8 + Math.abs(Math.sin(this.animTime * 2)) * 0.1;

                this.stepTime += delta;
                if (this.stepTime > 0.3) {
                    AudioSystem.playStep();
                    this.stepTime = 0;
                }
            } else {
                this.isMoving = false;
                this.dog.legs.forEach(l => { l.rotation.x = 0; });
                this.dog.body.position.y = 1.8;
            }
        } else {
            // 待机动画
            const idleT = now * 0.002;
            this.dog.tail.rotation.y = Math.sin(idleT * 5) * 0.4;
            this.dog.head.rotation.z = Math.sin(idleT) * 0.05;

            if (now - this.lastBarkTime > 6000 && Math.random() < 0.005) {
                AudioSystem.playBark();
                this.dog.group.position.y += 0.5;
                setTimeout(() => { this.dog.group.position.y -= 0.5; }, 100);
                this.lastBarkTime = now;
            }
        }

        // 更新建筑标签
        this.navBuildings.forEach(item => {
            const buildPos = item.mesh.position.clone();
            buildPos.y += 12;
            buildPos.project(this.camera);

            if (buildPos.z > 1) {
                item.element.style.display = 'none';
                return;
            } else {
                item.element.style.display = 'block';
            }

            const x = (buildPos.x * .5 + .5) * window.innerWidth;
            const y = (buildPos.y * -.5 + .5) * window.innerHeight;
            item.element.style.left = `${x}px`;
            item.element.style.top = `${y}px`;

            const dist = this.dog.group.position.distanceTo(item.mesh.position);
            if (dist < this.config.game.interactionDistance.hover) {
                if (!item.isHovered) {
                    item.element.classList.add('active');
                    item.element.style.fontSize = '2.5rem';
                    item.isHovered = true;
                }
                if (dist < this.config.game.interactionDistance.enter && !item.entered) {
                    item.entered = true;
                    this.enterBuilding(item);
                }
            } else {
                if (item.isHovered) {
                    item.element.classList.remove('active');
                    item.element.style.fontSize = '1.2rem';
                    item.isHovered = false;
                }
            }
        });

        this.composer.render();
    }
}
