import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { planetsData, createPlanet, createSun, createOrbit } from './planet.js';

class SolarSystem {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.planets = [];
        this.clock = null;
        
        this.init();
        this.createSolarSystem();
        this.animate();
    }
    
    init() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000011);
        
        this.camera = new THREE.PerspectiveCamera(
            60,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 50, 80);
        
        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        
        document.getElementById('canvas-container').appendChild(this.renderer.domElement);
        
        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.minDistance = 10;
        this.controls.maxDistance = 200;
        
        this.clock = new THREE.Clock();
        
        this.addLights();
        this.addStars();
        
        window.addEventListener('resize', () => this.onWindowResize());
    }
    
    addLights() {
        const ambientLight = new THREE.AmbientLight(0x333333, 0.5);
        this.scene.add(ambientLight);
        
        const pointLight = new THREE.PointLight(0xffffff, 2, 200);
        pointLight.position.set(0, 0, 0);
        this.scene.add(pointLight);
    }
    
    addStars() {
        const starsGeometry = new THREE.BufferGeometry();
        const starsMaterial = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.5,
            transparent: true,
            opacity: 0.8
        });
        
        const starsVertices = [];
        for (let i = 0; i < 10000; i++) {
            const x = (Math.random() - 0.5) * 1000;
            const y = (Math.random() - 0.5) * 1000;
            const z = (Math.random() - 0.5) * 1000;
            starsVertices.push(x, y, z);
        }
        
        starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
        const stars = new THREE.Points(starsGeometry, starsMaterial);
        this.scene.add(stars);
    }
    
    createSolarSystem() {
        const sun = createSun();
        this.scene.add(sun);
        
        planetsData.forEach((planetData) => {
            const orbit = createOrbit(planetData.orbitRadius);
            this.scene.add(orbit);
            
            const planet = createPlanet(planetData);
            
            const planetGroup = new THREE.Group();
            planetGroup.add(planet);
            
            this.planets.push({
                mesh: planet,
                group: planetGroup,
                data: planetData,
                angle: Math.random() * Math.PI * 2
            });
            
            this.scene.add(planetGroup);
        });
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        const delta = this.clock.getDelta();
        const baseSpeed = 0.5;
        
        this.planets.forEach((planet) => {
            planet.angle += (baseSpeed / planet.data.orbitPeriod) * delta;
            
            planet.group.position.x = Math.cos(planet.angle) * planet.data.orbitRadius;
            planet.group.position.z = Math.sin(planet.angle) * planet.data.orbitRadius;
            
            planet.mesh.rotation.y += (baseSpeed / planet.data.rotationPeriod) * delta * 0.1;
        });
        
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }
}

new SolarSystem();
