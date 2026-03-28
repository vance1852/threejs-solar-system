import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 初始化场景、相机、渲染器
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// 初始化轨道控制器
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 1;
controls.maxDistance = 100;

// 设置相机初始位置
camera.position.set(0, 20, 40);
camera.lookAt(0, 0, 0);

// 窗口大小调整处理
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 行星数据（基于真实天文数据比例）
const planetData = [
    { name: '水星', color: 0x8c7853, radius: 0.4, orbitRadius: 4, orbitalPeriod: 0.24 },
    { name: '金星', color: 0xffc649, radius: 0.9, orbitRadius: 6, orbitalPeriod: 0.62 },
    { name: '地球', color: 0x1e90ff, radius: 1, orbitRadius: 8, orbitalPeriod: 1 },
    { name: '火星', color: 0xcd5c5c, radius: 0.5, orbitRadius: 10, orbitalPeriod: 1.88 },
    { name: '木星', color: 0xd2691e, radius: 3, orbitRadius: 14, orbitalPeriod: 11.86 },
    { name: '土星', color: 0xffd700, radius: 2.5, orbitRadius: 18, orbitalPeriod: 29.46 },
    { name: '天王星', color: 0x40e0d0, radius: 1.5, orbitRadius: 22, orbitalPeriod: 84.01 },
    { name: '海王星', color: 0x0000cd, radius: 1.4, orbitRadius: 26, orbitalPeriod: 164.8 }
];

// 创建太阳
const sunGeometry = new THREE.SphereGeometry(2, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffdd00 });
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// 添加太阳光
const sunLight = new THREE.PointLight(0xffffff, 1, 100);
sunLight.position.set(0, 0, 0);
scene.add(sunLight);

// 添加环境光
const ambientLight = new THREE.AmbientLight(0x222222);
scene.add(ambientLight);

// 创建行星
const planets = [];
const planetOrbits = [];

planetData.forEach((data) => {
    // 创建行星几何体
    const planetGeometry = new THREE.SphereGeometry(data.radius, 32, 32);
    const planetMaterial = new THREE.MeshStandardMaterial({ color: data.color });
    const planet = new THREE.Mesh(planetGeometry, planetMaterial);
    
    // 创建轨道组（用于公转）
    const orbitGroup = new THREE.Group();
    orbitGroup.add(planet);
    
    // 设置行星在轨道上的初始位置
    planet.position.x = data.orbitRadius;
    
    scene.add(orbitGroup);
    planets.push({ mesh: planet, group: orbitGroup, data: data, angle: 0 });
    
    // 创建轨道线
    const orbitMaterial = new THREE.LineBasicMaterial({ color: 0x444444, opacity: 0.5, transparent: true });
    const orbitPoints = [];
    const orbitSegments = 64;
    
    for (let i = 0; i <= orbitSegments; i++) {
        const theta = (i / orbitSegments) * Math.PI * 2;
        orbitPoints.push(new THREE.Vector3(
            data.orbitRadius * Math.cos(theta),
            0,
            data.orbitRadius * Math.sin(theta)
        ));
    }
    
    const orbitGeometry = new THREE.BufferGeometry().setFromPoints(orbitPoints);
    const orbitLine = new THREE.Line(orbitGeometry, orbitMaterial);
    scene.add(orbitLine);
    planetOrbits.push(orbitLine);
});

// 动画循环
function animate() {
    requestAnimationFrame(animate);
    
    // 让太阳自转
    sun.rotation.y += 0.005;
    
    // 更新行星位置
    planets.forEach((planet) => {
        // 计算基于轨道周期的角速度（以地球为基准）
        const angularSpeed = (1 / planet.data.orbitalPeriod) * 0.002;
        planet.angle += angularSpeed;
        
        // 更新行星在轨道上的位置
        planet.mesh.position.x = planet.data.orbitRadius * Math.cos(planet.angle);
        planet.mesh.position.z = planet.data.orbitRadius * Math.sin(planet.angle);
        
        // 让行星自转
        planet.mesh.rotation.y += 0.01;
    });
    
    controls.update();
    renderer.render(scene, camera);
}

animate();