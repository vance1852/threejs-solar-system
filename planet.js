import * as THREE from 'three';

export const planetsData = [
    {
        name: '水星',
        radius: 0.3,
        orbitRadius: 8,
        orbitPeriod: 0.24,
        rotationPeriod: 58.6,
        color: 0xb5b5b5,
        emissive: 0x333333
    },
    {
        name: '金星',
        radius: 0.6,
        orbitRadius: 12,
        orbitPeriod: 0.62,
        rotationPeriod: 243,
        color: 0xe6c87a,
        emissive: 0x443322
    },
    {
        name: '地球',
        radius: 0.65,
        orbitRadius: 16,
        orbitPeriod: 1,
        rotationPeriod: 1,
        color: 0x2233ff,
        emissive: 0x112244
    },
    {
        name: '火星',
        radius: 0.4,
        orbitRadius: 20,
        orbitPeriod: 1.88,
        rotationPeriod: 1.03,
        color: 0xff4422,
        emissive: 0x441111
    },
    {
        name: '木星',
        radius: 2.5,
        orbitRadius: 30,
        orbitPeriod: 11.86,
        rotationPeriod: 0.41,
        color: 0xffaa55,
        emissive: 0x443322
    },
    {
        name: '土星',
        radius: 2.2,
        orbitRadius: 40,
        orbitPeriod: 29.46,
        rotationPeriod: 0.45,
        color: 0xffcc88,
        emissive: 0x443322,
        hasRings: true
    },
    {
        name: '天王星',
        radius: 1.4,
        orbitRadius: 52,
        orbitPeriod: 84.01,
        rotationPeriod: 0.72,
        color: 0x88eeff,
        emissive: 0x224444
    },
    {
        name: '海王星',
        radius: 1.3,
        orbitRadius: 64,
        orbitPeriod: 164.8,
        rotationPeriod: 0.67,
        color: 0x4466ff,
        emissive: 0x112244
    }
];

export function createPlanet(data) {
    const geometry = new THREE.SphereGeometry(data.radius, 64, 64);
    const material = new THREE.MeshStandardMaterial({
        color: data.color,
        emissive: data.emissive,
        roughness: 0.7,
        metalness: 0.1
    });
    
    const planet = new THREE.Mesh(geometry, material);
    
    if (data.hasRings) {
        const ringGeometry = new THREE.RingGeometry(data.radius * 1.3, data.radius * 2.2, 64);
        const ringMaterial = new THREE.MeshStandardMaterial({
            color: 0xccaa77,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.7
        });
        const rings = new THREE.Mesh(ringGeometry, ringMaterial);
        rings.rotation.x = Math.PI / 2.5;
        planet.add(rings);
    }
    
    return planet;
}

export function createSun() {
    const geometry = new THREE.SphereGeometry(5, 128, 128);
    const material = new THREE.MeshBasicMaterial({
        color: 0xffdd00,
        emissive: 0xffaa00
    });
    
    const sun = new THREE.Mesh(geometry, material);
    
    const glowGeometry = new THREE.SphereGeometry(6, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xffaa00,
        transparent: true,
        opacity: 0.3
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    sun.add(glow);
    
    return sun;
}

export function createOrbit(radius) {
    const points = [];
    const segments = 128;
    
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(
            Math.cos(angle) * radius,
            0,
            Math.sin(angle) * radius
        ));
    }
    
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
        color: 0x444444,
        transparent: true,
        opacity: 0.3
    });
    
    return new THREE.Line(geometry, material);
}
