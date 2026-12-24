'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, RoundedBox } from '@react-three/drei';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Product } from '@/lib/products';

function makeLabel(p: Product) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 720;
  const x = c.getContext('2d')!;
  x.fillStyle = p.bag;
  x.fillRect(0, 0, 512, 720);

  const g = x.createLinearGradient(0, 0, 512, 720);
  g.addColorStop(0, 'rgba(255,255,255,.10)');
  g.addColorStop(0.45, 'rgba(255,255,255,0)');
  g.addColorStop(1, 'rgba(0,0,0,.22)');
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 720);

  x.fillStyle = p.ink;
  x.font = '500 15px Inter, Arial, sans-serif';
  x.letterSpacing = '6px';
  x.fillText('AMARA', 44, 74);

  x.strokeStyle = p.ink;
  x.globalAlpha = 0.35;
  x.beginPath();
  x.moveTo(44, 100);
  x.lineTo(468, 100);
  x.stroke();
  x.globalAlpha = 1;

  x.font = 'italic 400 20px Georgia, serif';
  x.globalAlpha = 0.8;
  x.fillText(p.origin, 44, 140);
  x.globalAlpha = 1;

  x.font = '500 62px Georgia, serif';
  const words = p.name.split(' ');
  let y = 240;
  for (const w of words) {
    x.fillText(w, 44, y);
    y += 62;
  }

  x.font = '400 17px Inter, Arial, sans-serif';
  x.globalAlpha = 0.85;
  x.fillText(p.notes.join('  ·  '), 44, y + 26);
  x.globalAlpha = 1;

  x.font = '400 14px Inter, Arial, sans-serif';
  x.globalAlpha = 0.65;
  x.fillText(p.roast.toUpperCase() + ' ROAST', 44, 640);
  x.fillText('250 G / WHOLE BEAN', 44, 668);
  x.globalAlpha = 1;

  x.beginPath();
  x.ellipse(452, 640, 13, 18, 0.6, 0, Math.PI * 2);
  x.fillStyle = p.ink;
  x.fill();
  x.strokeStyle = p.bag;
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(441, 652);
  x.quadraticCurveTo(452, 643, 463, 628);
  x.stroke();

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function Bag({ product, offset }: { product: Product; offset: number }) {
  const label = useMemo(() => makeLabel(product), [product]);
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!g.current) return;
    g.current.position.y = offset + Math.sin(clock.elapsedTime * 0.8 + offset * 3) * 0.03;
  });
  return (
    <group ref={g} position={[offset, 0, 0]} rotation={[0, -0.28, 0]}>
      <RoundedBox args={[0.92, 1.36, 0.42]} radius={0.07} smoothness={5} castShadow>
        <meshStandardMaterial color={product.bag} roughness={0.72} metalness={0.04} />
      </RoundedBox>
      <mesh position={[0, 0.02, 0.212]}>
        <planeGeometry args={[0.86, 1.21]} />
        <meshStandardMaterial map={label} roughness={0.62} metalness={0} />
      </mesh>
      <mesh position={[0, 0.69, 0]}>
        <boxGeometry args={[0.94, 0.035, 0.44]} />
        <meshStandardMaterial color="#2a231e" roughness={0.55} metalness={0.2} />
      </mesh>
    </group>
  );
}

function Scene({ products, drag }: { products: Product[]; drag: React.MutableRefObject<{ rot: number; vel: number; down: boolean; x: number }> }) {
  const g = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!g.current) return;
    const d = drag.current;
    if (!d.down) d.rot += d.vel;
    d.vel *= 0.94;
    g.current.rotation.y += (d.rot - g.current.rotation.y) * 0.12;
  });
  const gap = 1.15;
  return (
    <group ref={g}>
      {products.map((p, i) => (
        <Bag key={p.slug} product={p} offset={(i - (products.length - 1) / 2) * gap} />
      ))}
      <ContactShadows position={[0, -0.74, 0]} opacity={0.34} scale={8} blur={2.6} far={2} color="#3a2a1c" />
    </group>
  );
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function BagViewer({ products, className = '' }: { products: Product[]; className?: string }) {
  const drag = useRef({ rot: -0.1, vel: 0, down: false, x: 0 });
  const [gl, setGl] = useState<boolean | null>(null);
  useEffect(() => setGl(hasWebGL()), []);
  if (gl === false) {
    return (
      <div className={`${className} am-bag-fallback`}>
        {products.map((p) => (
          <figure key={p.slug}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={`${p.name} bag`} />
            <figcaption>{p.name}</figcaption>
          </figure>
        ))}
      </div>
    );
  }
  if (gl === null) return <div className={className} />;
  return (
    <div
      className={className}
      style={{ touchAction: 'pan-y', cursor: 'grab' }}
      onPointerDown={(e) => {
        drag.current.down = true;
        drag.current.x = e.clientX;
      }}
      onPointerMove={(e) => {
        if (!drag.current.down) return;
        const dx = e.clientX - drag.current.x;
        drag.current.x = e.clientX;
        drag.current.rot += dx * 0.008;
        drag.current.vel = dx * 0.0016;
      }}
      onPointerUp={() => {
        drag.current.down = false;
      }}
      onPointerLeave={() => {
        drag.current.down = false;
      }}
    >
      <Canvas dpr={[1, 2]} shadows camera={{ position: [0, 0.15, 4.6], fov: 34 }}>
        <color attach="background" args={['#efece4']} />
        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 4, 4]} intensity={2.2} castShadow />
        <directionalLight position={[-4, 1, 2]} intensity={0.7} color="#ffd9b0" />
        <directionalLight position={[0, 2, -4]} intensity={1.1} color="#fff2e0" />
        <Scene products={products} drag={drag} />
      </Canvas>
    </div>
  );
}
