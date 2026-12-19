import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { BlochCoords } from '../quantum/types';

interface BlochSphere3DProps {
  coords: BlochCoords;
  size?: number;
}

function makeTextSprite(text: string, color = '#94a3b8'): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.font = 'bold 28px JetBrains Mono, monospace';
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 64, 32);

  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(0.55, 0.28, 1);
  return sprite;
}

export const BlochSphere3D: React.FC<BlochSphere3DProps> = ({ coords, size = 250 }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<THREE.ArrowHelper | null>(null);
  const tipRef = useRef<THREE.Mesh | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const targetVecRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1, 0));
  const currentVecRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1, 0));

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(2.35, 1.55, 2.55);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    groupRef.current = group;
    scene.add(group);

    // Inner translucent sphere
    const sphereGeo = new THREE.SphereGeometry(1, 32, 24);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.08,
    });
    group.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Wireframe latitude/longitude
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1.002, 16, 12), wireMat));

    // Equator ring (XY plane)
    const eqGeo = new THREE.RingGeometry(0.992, 1.012, 64);
    const eqMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    const eq = new THREE.Mesh(eqGeo, eqMat);
    eq.rotation.x = Math.PI / 2;
    group.add(eq);

    // Meridian ring (XZ plane)
    const merGeo = new THREE.RingGeometry(0.994, 1.006, 64);
    const merMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.28,
    });
    group.add(new THREE.Mesh(merGeo, merMat));

    // Axes (Three.js Y = Bloch Z)
    const addAxis = (from: THREE.Vector3, to: THREE.Vector3, color: number) => {
      const geo = new THREE.BufferGeometry().setFromPoints([from, to]);
      group.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.6 })));
    };

    addAxis(new THREE.Vector3(0, -1.25, 0), new THREE.Vector3(0, 1.25, 0), 0x22d3ee); // Z
    addAxis(new THREE.Vector3(-1.2, 0, 0), new THREE.Vector3(1.2, 0, 0), 0xec4899); // Y
    addAxis(new THREE.Vector3(0, 0, -1.2), new THREE.Vector3(0, 0, 1.2), 0x8b5cf6); // X

    // 6 Cardinal State Labels
    const addLabel = (txt: string, pos: [number, number, number], col: string) => {
      const sp = makeTextSprite(txt, col);
      sp.position.set(...pos);
      group.add(sp);
    };
    addLabel('|0⟩', [0, 1.38, 0], '#22d3ee');
    addLabel('|1⟩', [0, -1.38, 0], '#ec4899');
    addLabel('|+⟩', [0, 0, 1.36], '#a78bfa');
    addLabel('|−⟩', [0, 0, -1.36], '#94a3b8');
    addLabel('|+i⟩', [1.34, 0, 0], '#f472b6');
    addLabel('|−i⟩', [-1.34, 0, 0], '#94a3b8');

    // State vector arrow
    const arrow = new THREE.ArrowHelper(
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, 0, 0),
      1,
      0x22d3ee,
      0.22,
      0.12
    );
    arrowRef.current = arrow;
    group.add(arrow);

    const tipGeo = new THREE.SphereGeometry(0.075, 16, 16);
    const tipMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9 });
    const tip = new THREE.Mesh(tipGeo, tipMat);
    tipRef.current = tip;
    group.add(tip);

    // Drag-to-orbit
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    const dom = renderer.domElement;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging || !groupRef.current) return;
      groupRef.current.rotation.y += (e.clientX - prevX) * 0.012;
      groupRef.current.rotation.x += (e.clientY - prevY) * 0.012;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging && groupRef.current) {
        groupRef.current.rotation.y += 0.0022;
      }

      // Smoothly interpolate state vector
      currentVecRef.current.lerp(targetVecRef.current, 0.16);
      const v = currentVecRef.current;
      const len = v.length();
      if (arrowRef.current && tipRef.current) {
        if (len < 0.04) {
          arrowRef.current.setLength(0.04, 0.02, 0.02);
          tipRef.current.position.set(0, 0, 0);
        } else {
          arrowRef.current.setDirection(v.clone().normalize());
          arrowRef.current.setLength(len, 0.19, 0.11);
          tipRef.current.position.copy(v);
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      renderer.dispose();
    };
  }, [size]);

  useEffect(() => {
    targetVecRef.current.set(coords.y, coords.z, coords.x);
  }, [coords]);

  const radius = Math.sqrt(coords.x ** 2 + coords.y ** 2 + coords.z ** 2);
  const isEntangled = radius < 0.92;

  return (
    <div className="flex flex-col items-center">
      <div
        ref={mountRef}
        className="cursor-grab active:cursor-grabbing rounded-[var(--radius-control)] border border-[var(--border-subtle)] bg-[#0b0f17]"
        style={{ width: size, height: size }}
        title="Drag to rotate 3D Bloch sphere"
      />
      <div className="mt-2.5 grid grid-cols-3 gap-2 text-[12px] font-mono w-full text-center">
        <div className="q-elevated px-2 py-1 text-[var(--text-secondary)]">
          θ <span className="text-[var(--text-primary)]">{((coords.theta * 180) / Math.PI).toFixed(0)}°</span>
        </div>
        <div className="q-elevated px-2 py-1 text-[var(--text-secondary)]">
          φ <span className="text-[var(--text-primary)]">{((coords.phi * 180) / Math.PI).toFixed(0)}°</span>
        </div>
        <div
          className={`rounded-[var(--radius-control)] px-2 py-1 border ${
            isEntangled
              ? 'bg-pink-500/15 border-pink-500/40 text-pink-300'
              : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
          }`}
          title="Purity: 1.0 = pure state on surface; < 1.0 = entangled/mixed inside sphere"
        >
          {isEntangled ? 'Entangled' : 'Pure'} {coords.purity.toFixed(2)}
        </div>
      </div>
    </div>
  );
};
