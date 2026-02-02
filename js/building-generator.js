/**
 * 建筑生成器
 * 根据配置数据生成各种类型的建筑物
 */

import * as THREE from 'three';

/**
 * 创建导航建筑
 * @param {THREE.Scene} scene - Three.js 场景对象
 * @param {Array} navData - 建筑配置数据
 * @param {Object} textures - 纹理对象
 * @returns {Array} 建筑对象数组
 */
export function createNavBuildings(scene, navData, textures) {
    const uiLayer = document.getElementById('ui-layer');
    const navBuildings = [];
    
    const woodMat = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.7 });
    const whiteWoodMat = new THREE.MeshStandardMaterial({ map: textures.whiteWood, roughness: 0.6 });
    const glassMat = new THREE.MeshStandardMaterial({ 
        color: 0x87ceeb, 
        roughness: 0.05, 
        metalness: 0.8, 
        emissive: 0x112233, 
        emissiveIntensity: 0.1 
    });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x2c3e50, roughness: 0.5 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0x555555, roughness: 0.4, metalness: 0.8 });

    navData.forEach(data => {
        const group = new THREE.Group();
        group.position.set(data.x, 0, data.z);

        const width = 10, height = 8 * data.floors, depth = 10;

        // 根据建筑类型生成不同的建筑
        if (data.type === 'church') {
            buildChurch(group, height, depth, whiteWoodMat, darkMat);
        } else if (data.type === 'watertower') {
            buildWaterTower(group, woodMat, metalMat, darkMat);
        } else if (data.type === 'windmill') {
            buildWindmill(group, woodMat, darkMat, metalMat, data);
        } else if (data.type === 'forge') {
            buildForge(group, woodMat, darkMat, metalMat, textures);
        } else {
            buildStandardBuilding(group, width, height, depth, data, woodMat, darkMat, glassMat, textures);
        }

        scene.add(group);

        // 创建标签
        const label = document.createElement('div');
        label.className = 'nav-label';
        label.innerText = data.nameEn;
        uiLayer.appendChild(label);

        navBuildings.push({ mesh: group, element: label, data: data, isHovered: false });
    });

    return navBuildings;
}

/**
 * 构建教堂
 */
function buildChurch(group, height, depth, whiteWoodMat, darkMat) {
    // 主大厅
    const base = new THREE.Mesh(new THREE.BoxGeometry(10, height + 4, depth + 4), whiteWoodMat);
    base.position.y = (height + 4) / 2;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    // 尖塔
    const towerH = 12;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(6, towerH, 6), whiteWoodMat);
    tower.position.set(0, height + 4 + towerH / 2, depth / 2);
    tower.castShadow = true;
    group.add(tower);

    // 尖顶
    const steeple = new THREE.Mesh(new THREE.ConeGeometry(4, 8, 4), darkMat);
    steeple.position.set(0, height + 4 + towerH + 4, depth / 2);
    steeple.rotation.y = Math.PI / 4;
    group.add(steeple);

    // 主屋顶
    const mainRoof = new THREE.Mesh(new THREE.ConeGeometry(9, 6, 4, 1, false, Math.PI / 4), darkMat);
    mainRoof.position.y = height + 4 + 3;
    mainRoof.scale.set(1.2, 1, 1.8);
    group.add(mainRoof);

    // 十字架
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.5, 3, 0.5), new THREE.MeshStandardMaterial({ color: 0xffd700 }));
    vBar.position.set(0, height + 4 + towerH + 9, depth / 2);
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 0.5), new THREE.MeshStandardMaterial({ color: 0xffd700 }));
    hBar.position.set(0, height + 4 + towerH + 8.5, depth / 2);
    group.add(vBar, hBar);

    // 门
    const door = new THREE.Mesh(new THREE.BoxGeometry(3, 5, 0.5), new THREE.MeshStandardMaterial({ color: 0x3e2723 }));
    door.position.set(0, 2.5, depth / 2 + 2.1);
    group.add(door);
}

/**
 * 构建水塔
 */
function buildWaterTower(group, woodMat, metalMat, darkMat) {
    // 支腿
    const legH = 20;
    const legGeo = new THREE.CylinderGeometry(0.5, 0.5, legH);
    const positions = [[-3, -3], [3, -3], [3, 3], [-3, 3]];
    positions.forEach(p => {
        const leg = new THREE.Mesh(legGeo, woodMat);
        leg.position.set(p[0], legH / 2, p[1]);
        leg.castShadow = true;
        group.add(leg);
    });

    // 支撑
    const braceH = 10;
    const brace = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.5, 6.5), metalMat);
    brace.position.y = braceH;
    group.add(brace);

    // 水箱
    const tankH = 10;
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, tankH, 16), woodMat);
    tank.position.y = legH + tankH / 2;
    tank.castShadow = true;
    group.add(tank);

    // 屋顶
    const roof = new THREE.Mesh(new THREE.ConeGeometry(6, 3, 16), darkMat);
    roof.position.y = legH + tankH + 1.5;
    group.add(roof);

    // 出水口
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 6), metalMat);
    spout.rotation.z = Math.PI / 2;
    spout.position.set(4, legH + 2, 0);
    group.add(spout);
}

/**
 * 构建风车
 */
function buildWindmill(group, woodMat, darkMat, metalMat, data) {
    // 基座塔
    const towerH = 18;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(3, 5, towerH, 8), woodMat);
    base.position.y = towerH / 2;
    base.castShadow = true;
    group.add(base);

    // 顶盖
    const cap = new THREE.Mesh(new THREE.SphereGeometry(3.2, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2), darkMat);
    cap.position.y = towerH;
    group.add(cap);

    // 叶片组（用于动画）
    const bladeGroup = new THREE.Group();
    bladeGroup.position.set(0, towerH, 3);

    // 中心轮毂
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 8), metalMat);
    hub.rotation.x = Math.PI / 2;
    bladeGroup.add(hub);

    // 4 个叶片
    const bladeGeo = new THREE.BoxGeometry(1.5, 12, 0.2);
    const sailMat = new THREE.MeshStandardMaterial({ color: 0xecf0f1, side: THREE.DoubleSide });
    for (let i = 0; i < 4; i++) {
        const blade = new THREE.Mesh(bladeGeo, sailMat);
        blade.position.y = 6;
        const singleBlade = new THREE.Group();
        singleBlade.add(blade);
        singleBlade.rotation.z = i * (Math.PI / 2);
        bladeGroup.add(singleBlade);
    }

    group.add(bladeGroup);
    // 存储引用用于动画
    data.animObject = bladeGroup;
}

/**
 * 构建铁匠铺
 */
function buildForge(group, woodMat, darkMat, metalMat, textures) {
    // 柱子
    const pillH = 10;
    const positions = [[-4, -4], [4, -4], [4, 4], [-4, 4]];
    positions.forEach(p => {
        const pole = new THREE.Mesh(new THREE.BoxGeometry(1, pillH, 1), woodMat);
        pole.position.set(p[0], pillH / 2, p[1]);
        group.add(pole);
    });

    // 屋顶
    const roof = new THREE.Mesh(new THREE.ConeGeometry(7, 4, 4, 1, false, Math.PI / 4), darkMat);
    roof.position.y = pillH + 2;
    roof.scale.set(1.4, 1, 1.4);
    group.add(roof);

    // 熔炉
    const forge = new THREE.Mesh(new THREE.BoxGeometry(3, 4, 3), new THREE.MeshStandardMaterial({ map: textures.brickGrey }));
    forge.position.set(0, 2, -2);
    group.add(forge);

    // 火焰
    const fire = new THREE.Mesh(new THREE.BoxGeometry(2, 1, 2), new THREE.MeshStandardMaterial({ 
        color: 0xff4500, 
        emissive: 0xff4500, 
        emissiveIntensity: 2 
    }));
    fire.position.set(0, 2.5, -1.8);
    group.add(fire);

    // 铁砧
    const anvilBase = new THREE.Mesh(new THREE.CylinderGeometry(1, 1.5, 2), metalMat);
    anvilBase.position.set(2, 1, 2);
    const anvilTop = new THREE.Mesh(new THREE.BoxGeometry(3, 1, 1.5), metalMat);
    anvilTop.position.set(2, 2.5, 2);
    group.add(anvilBase, anvilTop);
}

/**
 * 构建标准建筑（酒馆、警长办公室等）
 */
function buildStandardBuilding(group, width, height, depth, data, woodMat, darkMat, glassMat, textures) {
    let wallMat;
    if (data.type === 'bank') wallMat = new THREE.MeshStandardMaterial({ map: textures.brickRed, roughness: 0.9 });
    else if (data.type === 'sheriff') wallMat = new THREE.MeshStandardMaterial({ map: textures.brickBlue, roughness: 0.9 });
    else wallMat = woodMat;

    const base = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), wallMat);
    base.position.y = height / 2;
    base.castShadow = true;
    base.receiveShadow = true;
    group.add(base);

    const deck = new THREE.Mesh(new THREE.BoxGeometry(width + 2, 0.5, depth + 4), woodMat);
    deck.position.y = 1;
    deck.receiveShadow = true;
    group.add(deck);

    if (data.type === 'bank') {
        const roof = new THREE.Mesh(new THREE.BoxGeometry(width + 2, 1, depth + 2), new THREE.MeshStandardMaterial({ color: 0xffffff }));
        roof.position.y = height + 0.5;
        group.add(roof);
    } else {
        const roof = new THREE.Mesh(new THREE.ConeGeometry(9, 6, 4, 1, false, Math.PI / 4), darkMat);
        roof.position.y = height + 3;
        roof.scale.set(1, 1, 1.4);
        group.add(roof);
    }

    const door = new THREE.Mesh(new THREE.BoxGeometry(3, 5, 0.5), darkMat);
    door.position.set(0, 3.5, depth / 2 + 0.1);
    group.add(door);

    const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 0.8), new THREE.MeshStandardMaterial({ 
        color: 0xffaa00, 
        emissive: 0xffaa00, 
        emissiveIntensity: 10 
    }));
    l1.position.set(width / 2 - 0.5, 5, depth / 2 + 1);
    group.add(l1);
    const light1 = new THREE.PointLight(0xffaa00, 2, 20);
    light1.position.copy(l1.position);
    group.add(light1);

    if (data.floors > 0) {
        const winL = new THREE.Mesh(new THREE.BoxGeometry(2, 3, 0.5), glassMat);
        winL.position.set(-3, 5, depth / 2 + 0.1);
        group.add(winL);
        const winR = new THREE.Mesh(new THREE.BoxGeometry(2, 3, 0.5), glassMat);
        winR.position.set(3, 5, depth / 2 + 0.1);
        group.add(winR);
    }
}

/**
 * 创建环境装饰（仙人掌和石头）
 * @param {THREE.Scene} scene - Three.js 场景对象
 */
export function createEnvironmentDecorations(scene) {
    for (let i = 0; i < 40; i++) createHighDefCactus(scene);
    for (let i = 0; i < 40; i++) createHighDefRock(scene);
}

/**
 * 创建仙人掌
 */
function createHighDefCactus(scene) {
    const x = (Math.random() - 0.5) * 220;
    const z = (Math.random() - 0.5) * 220;
    if (Math.abs(x) < 25 && Math.abs(z) < 25) return;

    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: 0x27ae60, roughness: 0.6 });
    const h = 2 + Math.random() * 4;
    const stem = new THREE.Mesh(new THREE.BoxGeometry(1, h, 1), mat);
    stem.position.y = h / 2;
    stem.castShadow = true;
    stem.receiveShadow = true;
    group.add(stem);

    if (Math.random() > 0.4) {
        const armH = 1.5;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mat);
        arm.position.set(0.8, h * 0.6, 0);
        arm.castShadow = true;
        const armUp = new THREE.Mesh(new THREE.BoxGeometry(1, armH, 1), mat);
        armUp.position.set(0.8, h * 0.6 + armH / 2 + 0.5, 0);
        armUp.castShadow = true;
        group.add(arm, armUp);
    }
    group.position.set(x, 0, z);
    group.rotation.y = Math.random() * Math.PI * 2;
    scene.add(group);
}

/**
 * 创建石头
 */
function createHighDefRock(scene) {
    const x = (Math.random() - 0.5) * 220;
    const z = (Math.random() - 0.5) * 220;
    if (Math.abs(x) < 15 && Math.abs(z) < 15) return;

    const s = 0.5 + Math.random();
    const geo = new THREE.DodecahedronGeometry(s, 0);
    const mat = new THREE.MeshStandardMaterial({ color: 0x795548, roughness: 0.9, flatShading: true });
    const rock = new THREE.Mesh(geo, mat);
    rock.position.set(x, s * 0.4, z);
    rock.rotation.set(Math.random(), Math.random(), Math.random());
    rock.castShadow = true;
    rock.receiveShadow = true;
    scene.add(rock);
}
