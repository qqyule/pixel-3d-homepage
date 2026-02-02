/**
 * 角色系统（狗）
 * 创建和管理主角色
 */

import * as THREE from 'three';

/**
 * 创建狗角色
 * @param {THREE.Scene} scene - Three.js 场景对象
 * @returns {Object} 包含狗模型和相关数据的对象
 */
export function createDog(scene) {
    const dogGroup = new THREE.Group();
    const furMat = new THREE.MeshStandardMaterial({ color: 0xd35400, roughness: 0.6, flatShading: true });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    const blackMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.2 });

    // 身体
    const dogBody = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 3.2), furMat);
    dogBody.position.y = 1.8;
    dogBody.castShadow = true;
    dogGroup.add(dogBody);

    // 头部
    const dogHead = new THREE.Group();
    dogHead.position.set(0, 2.8, 2.0);
    dogHead.add(new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.4, 1.6), furMat));

    // 耳朵
    const earL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.7, 0.4), furMat);
    earL.position.set(0.5, 0.8, -0.3);
    dogHead.add(earL);
    const earR = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.7, 0.4), furMat);
    earR.position.set(-0.5, 0.8, -0.3);
    dogHead.add(earR);

    // 鼻子
    const nose = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 0.3), blackMat);
    nose.position.set(0, -0.2, 0.85);
    dogHead.add(nose);

    // 项圈
    const collar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.2, 1.7), new THREE.MeshStandardMaterial({ color: 0xe74c3c }));
    collar.position.y = -0.6;
    dogHead.add(collar);
    dogGroup.add(dogHead);

    // 尾巴
    const dogTail = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 1.2), whiteMat);
    dogTail.position.set(0, 2.4, -1.5);
    dogTail.geometry.translate(0, 0, -0.6);
    dogTail.rotation.x = Math.PI / 3;
    dogGroup.add(dogTail);

    // 腿部
    const legs = [];
    const legGeo = new THREE.BoxGeometry(0.5, 1.8, 0.5);
    const legPositions = [
        { x: -0.6, z: 1.2 },
        { x: 0.6, z: 1.2 },
        { x: -0.6, z: -1.2 },
        { x: 0.6, z: -1.2 }
    ];
    
    legPositions.forEach(pos => {
        const pivot = new THREE.Group();
        pivot.position.set(pos.x, 1.8, pos.z);
        const leg = new THREE.Mesh(legGeo, whiteMat);
        leg.position.y = -0.9;
        leg.castShadow = true;
        pivot.add(leg);
        dogGroup.add(pivot);
        legs.push(pivot);
    });

    scene.add(dogGroup);

    return {
        group: dogGroup,
        body: dogBody,
        head: dogHead,
        tail: dogTail,
        legs: legs
    };
}
