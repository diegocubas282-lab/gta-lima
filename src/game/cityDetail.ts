import * as THREE from 'three';
import { LIMA_BUILDINGS } from './world';

/**
 * Segunda pasada artística del mapa: carpintería de ventanas, cristales,
 * marcos metálicos y rótulos comerciales. Usa InstancedMesh para mantener
 * bajo el coste de render y no altera colisiones ni coordenadas jugables.
 */
export function buildCityDetail(scene: THREE.Scene): void {
  const frameGeometry = new THREE.BoxGeometry(1.82, 1.42, 0.13);
  const glassGeometry = new THREE.BoxGeometry(1.48, 1.08, 0.075);
  const frameMaterial = new THREE.MeshStandardMaterial({
    color: 0x64748b, metalness: 0.72, roughness: 0.34,
  });
  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x8abbd0, metalness: 0.32, roughness: 0.16,
    clearcoat: 0.9, clearcoatRoughness: 0.12,
    emissive: 0x142b3b, emissiveIntensity: 0.16,
  });

  const frameMatrices: THREE.Matrix4[] = [];
  const glassMatrices: THREE.Matrix4[] = [];
  const glassTints: THREE.Color[] = [];
  const dummy = new THREE.Object3D();

  for (const building of LIMA_BUILDINGS) {
    if (building.style === 'port' || building.style === 'airport') continue;
    const baseY = building.baseY ?? 0;
    const inset = building.style === 'modern' ? 0.9 : 0;
    const halfW = (building.w - inset * 2) * 0.5;
    const halfD = (building.d - inset * 2) * 0.5;
    const floorStep = building.style === 'cerro' ? 3.0 : 3.35;
    const windowW = building.style === 'cerro' ? 1.15 : building.style === 'smp' ? 1.45 : 1.62;
    const columnsX = Math.max(2, Math.floor((building.w - 5) / (windowW + 2.2)));
    const columnsZ = Math.max(2, Math.floor((building.d - 5) / (windowW + 2.2)));
    const floors = Math.max(1, Math.floor((building.h - 3.2) / floorStep));

    for (let floor = 0; floor < floors; floor++) {
      const y = baseY + 2.0 + floor * floorStep;
      for (let col = 0; col < columnsX; col++) {
        const x = building.x - halfW + 2.7 + col * ((halfW * 2 - 5.4) / Math.max(1, columnsX - 1));
        for (const side of [-1, 1]) {
          const z = building.z + side * (halfD + 0.075);
          const rotation = side > 0 ? 0 : Math.PI;
          dummy.position.set(x, y, z);
          dummy.rotation.set(0, rotation, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          frameMatrices.push(dummy.matrix.clone());
          dummy.position.z += side * 0.045;
          dummy.updateMatrix();
          glassMatrices.push(dummy.matrix.clone());
          glassTints.push(new THREE.Color((floor + col) % 5 === 0 ? 0xffdca0 : 0x8bc9e8));
        }
      }
      for (let col = 0; col < columnsZ; col++) {
        const z = building.z - halfD + 2.7 + col * ((halfD * 2 - 5.4) / Math.max(1, columnsZ - 1));
        for (const side of [-1, 1]) {
          const x = building.x + side * (halfW + 0.075);
          dummy.position.set(x, y, z);
          dummy.rotation.set(0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          frameMatrices.push(dummy.matrix.clone());
          dummy.position.x += side * 0.045;
          dummy.updateMatrix();
          glassMatrices.push(dummy.matrix.clone());
          glassTints.push(new THREE.Color((floor + col) % 6 === 0 ? 0xffdca0 : 0x8bc9e8));
        }
      }
    }
  }

  if (frameMatrices.length) {
    const frames = new THREE.InstancedMesh(frameGeometry, frameMaterial, frameMatrices.length);
    const panes = new THREE.InstancedMesh(glassGeometry, glassMaterial, glassMatrices.length);
    frames.name = 'city-detail-window-frames';
    panes.name = 'city-detail-window-glass';
    frameMatrices.forEach((matrix, index) => frames.setMatrixAt(index, matrix));
    glassMatrices.forEach((matrix, index) => {
      panes.setMatrixAt(index, matrix);
      panes.setColorAt(index, glassTints[index]);
    });
    frames.castShadow = true;
    frames.receiveShadow = true;
    panes.castShadow = false;
    panes.receiveShadow = true;
    frames.instanceMatrix.needsUpdate = true;
    panes.instanceMatrix.needsUpdate = true;
    frames.computeBoundingSphere();
    panes.computeBoundingSphere();
    scene.add(frames, panes);
  }

  // Rótulos de comercio de barrio para dar identidad visual a San Martín de Porres.
  const shops = LIMA_BUILDINGS.filter((b) => b.style === 'smp');
  const labels = ['BODEGA', 'BOTICA', 'FERRETERÍA', 'MERCADO', 'RESTAURANTE', 'BAZAR'];
  const signMaterials: THREE.MeshBasicMaterial[] = [];
  shops.forEach((building, index) => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const palette = ['#075985', '#166534', '#92400e', '#9f1239', '#1e40af', '#713f12'];
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = palette[index % palette.length];
    ctx.fillRect(8, 8, 496, 112);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, 488, 104);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(labels[index % labels.length], 256, 65, 460);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
    signMaterials.push(material);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(8, building.w * 0.72), 1.35), material);
    sign.position.set(building.x, (building.baseY ?? 0) + 3.2, building.z + building.d / 2 + 0.16);
    sign.name = 'smp-local-shop-sign';
    scene.add(sign);
  });
}
