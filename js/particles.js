/**
 * 粒子系统
 * 创建和管理漂浮的粒子效果
 */

import * as THREE from 'three';

/**
 * 创建粒子系统
 * @param {THREE.Scene} scene - Three.js 场景对象
 * @param {Object} config - 粒子配置参数
 * @returns {THREE.Points} 粒子对象
 */
export function createParticles(scene, config = {}) {
    // 使用配置或默认值
    const particleCount = config.count || 300;
    const spread = config.spread || 200;
    const maxHeight = config.maxHeight || 40;
    const minSpeed = config.minSpeed || 0.005;
    const maxSpeed = config.maxSpeed || 0.025;
    
    const geometry = new THREE.BufferGeometry();
    const positions = [];
    const speeds = [];

    for (let i = 0; i < particleCount; i++) {
        positions.push(
            (Math.random() - 0.5) * spread,
            Math.random() * maxHeight,
            (Math.random() - 0.5) * spread
        );
        speeds.push(Math.random() * (maxSpeed - minSpeed) + minSpeed);
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
        color: parseInt(config.color || '0xffd700'),
        size: config.size || 0.3,
        transparent: true,
        opacity: config.opacity || 0.8,
        blending: THREE.AdditiveBlending
    });
    
    const particles = new THREE.Points(geometry, material);
    particles.userData = { 
        speeds: speeds,
        maxHeight: maxHeight,
        rotationSpeed: config.rotationSpeed || 0.0005
    };
    scene.add(particles);
    
    return particles;
}

/**
 * 更新粒子动画
 * @param {THREE.Points} particles - 粒子对象
 */
export function updateParticles(particles) {
    if (!particles) return;
    
    const positions = particles.geometry.attributes.position.array;
    const speeds = particles.userData.speeds;
    const maxHeight = particles.userData.maxHeight || 40;
    const rotationSpeed = particles.userData.rotationSpeed || 0.0005;
    const particleCount = speeds.length;
    
    for(let i=0; i<particleCount; i++) {
        positions[i*3 + 1] += speeds[i];
        if(positions[i*3 + 1] > maxHeight) positions[i*3 + 1] = 0;
    }
    
    particles.geometry.attributes.position.needsUpdate = true;
    particles.rotation.y += rotationSpeed;
}
