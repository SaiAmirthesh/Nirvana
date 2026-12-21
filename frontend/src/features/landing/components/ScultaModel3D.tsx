import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { MotionValue } from 'framer-motion';

interface ScultaModel3DProps {
  modelPath: '/nirvana_graph.glb' | '/nirvana_pentagon.glb';
  mode: 'graph' | 'pentagon';
  scrollProgress: MotionValue<number>;
  activeIndex: number;
  className?: string;
}

// Sculta Z-up (x, y, z) mapped to glTF Y-up (x, z, -y)
const SCULTA_GRAPH_NODES = [
  new THREE.Vector3(-1.35, 0.35, -0.25),
  new THREE.Vector3(-0.78, -0.25, 0.25),
  new THREE.Vector3(-0.18, 0.25, -0.30),
  new THREE.Vector3(0.45, -0.30, 0.22),
  new THREE.Vector3(0.12, 0.42, 0.85),
  new THREE.Vector3(1.18, 0.20, -0.15),
];

export const ScultaModel3D: React.FC<ScultaModel3DProps> = ({
  modelPath,
  mode,
  scrollProgress,
  activeIndex,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeIdxRef = useRef(activeIndex);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    // Zoom in close for single-node focus in graph mode and partial-dial pentagon
    camera.position.set(0, mode === 'graph' ? 0.55 : 0.08, mode === 'graph' ? 2.15 : 3.0);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Realistic PBR studio environment map for brushed/machined metallic reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.85;

    // Cool silver & blue studio lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 2.5);
    keyLight.position.set(3.5, 5, 4.5);
    scene.add(keyLight);

    const silverRim = new THREE.DirectionalLight(0x94a3b8, 2.2);
    silverRim.position.set(-4.5, 3, -3);
    scene.add(silverRim);

    const blueFill = new THREE.PointLight(0x38bdf8, 2.4, 12);
    blueFill.position.set(0, -1.8, 3.2);
    scene.add(blueFill);

    const pivot = new THREE.Group();
    const modelOffsetGroup = new THREE.Group();
    pivot.add(modelOffsetGroup);
    scene.add(pivot);

    let nodeLocalTargets: THREE.Vector3[] = [];
    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(
      modelPath,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;

        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetSize = mode === 'pentagon' ? 3.8 : 4.2;
        const scale = targetSize / maxDim;

        model.position.sub(center);
        model.scale.setScalar(scale);

        // Orient pentagon upright facing camera with subtle 3D depth tilt
        if (mode === 'graph') {
          nodeLocalTargets = SCULTA_GRAPH_NODES.map((n) =>
            n.clone().sub(center).multiplyScalar(scale)
          );
          if (nodeLocalTargets[0]) {
            modelOffsetGroup.position.copy(nodeLocalTargets[0]).negate();
          }
        } else {
          model.rotation.x = Math.PI / 2;
        }

        modelOffsetGroup.add(model);
        setLoaded(true);
      },
      undefined,
      (err) => {
        console.error(`Failed to load ${modelPath}:`, err);
      }
    );

    let pointerX = 0;
    let pointerY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const handlePointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };
    container.addEventListener('pointermove', handlePointerMove);
    container.addEventListener('pointerleave', handlePointerLeave);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const idx = activeIdxRef.current;

      if (mode === 'graph') {
        const safeIdx = Math.min(Math.max(idx, 0), SCULTA_GRAPH_NODES.length - 1);
        const targetNode = nodeLocalTargets[safeIdx];
        if (targetNode) {
          modelOffsetGroup.position.x = THREE.MathUtils.lerp(modelOffsetGroup.position.x, -targetNode.x, 0.08);
          modelOffsetGroup.position.y = THREE.MathUtils.lerp(modelOffsetGroup.position.y, -targetNode.y, 0.08);
          modelOffsetGroup.position.z = THREE.MathUtils.lerp(modelOffsetGroup.position.z, -targetNode.z, 0.08);
        }

        const targetRotY = (safeIdx - 2.5) * 0.28 + Math.sin(t * 0.6) * 0.14 + pointerX * 0.25;
        const targetRotX = 0.26 + pointerY * 0.18;

        pivot.rotation.y = THREE.MathUtils.lerp(pivot.rotation.y, targetRotY, 0.07);
        pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, targetRotX, 0.07);
        pivot.position.y = THREE.MathUtils.lerp(pivot.position.y, Math.sin(t * 1.6) * 0.03, 0.08);
      } else {
        // Partial pentagon anchored on the left edge: turns 72° per rule so each new node enters from off-screen
        const targetRotZ = -Math.PI / 2 - (idx * Math.PI * 2) / 5;
        const targetRotY = 0.24 + pointerX * 0.14;
        const targetRotX = -0.12 + pointerY * 0.1;

        pivot.position.x = THREE.MathUtils.lerp(pivot.position.x, -1.25, 0.08);
        pivot.position.y = THREE.MathUtils.lerp(pivot.position.y, Math.sin(t * 1.4) * 0.025, 0.08);
        pivot.rotation.z = THREE.MathUtils.lerp(pivot.rotation.z, targetRotZ, 0.08);
        pivot.rotation.y = THREE.MathUtils.lerp(pivot.rotation.y, targetRotY, 0.08);
        pivot.rotation.x = THREE.MathUtils.lerp(pivot.rotation.x, targetRotX, 0.08);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelPath, mode, scrollProgress]);

  return (
    <div ref={mountRef} className={`relative w-full h-[380px] sm:h-[480px] ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center text-[11px] font-mono text-sky-400/80">
          Loading 3D Metallic Mesh...
        </div>
      )}
    </div>
  );
};
