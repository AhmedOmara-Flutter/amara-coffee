'use client';

import * as THREE from 'three';
import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree, useLoader } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const ASSET = process.env.NEXT_PUBLIC_BASE_PATH || '';

function usePBR(id: string, repeat = 1) {
  const base = `${ASSET}/tex/${id}`;
  const [map, normalMap, roughnessMap] = useLoader(THREE.TextureLoader, [
    `${base}_Color.jpg`,
    `${base}_NormalGL.jpg`,
    `${base}_Roughness.jpg`,
  ]) as THREE.Texture[];
  map.colorSpace = THREE.SRGBColorSpace;
  [map, normalMap, roughnessMap].forEach((t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat, repeat);
    t.anisotropy = 8;
  });
  return { map, normalMap, roughnessMap };
}

function rippleNormal() {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d')!;
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const nx = Math.sin(x * 0.06 + Math.sin(y * 0.02) * 2) * 0.35 + Math.sin(y * 0.11) * 0.12;
      const ny = Math.cos(y * 0.05 + Math.cos(x * 0.03) * 2) * 0.35 + Math.cos(x * 0.09) * 0.12;
      img.data[i] = (nx * 0.5 + 0.5) * 255;
      img.data[i + 1] = (ny * 0.5 + 0.5) * 255;
      img.data[i + 2] = 235;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return t;
}

/* ------------------------------------------------------------------ *
 * studio light rig: three softboxes built into a PMREM environment
 * ------------------------------------------------------------------ */
function Env() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const envScene = new THREE.Scene();
    const box = (
      w: number,
      h: number,
      pos: [number, number, number],
      rot: [number, number, number],
      color: string,
      intensity: number
    ) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide })
      );
      m.position.set(...pos);
      m.rotation.set(...rot);
      envScene.add(m);
    };
    // key softbox: high, camera right, slightly in front
    box(6, 5, [4.6, 3.0, 3.4], [0.35, -0.85, 0.15], '#fff4e2', 5);
    // fill: low and wide, camera left
    box(6, 8, [-6, 1.6, 2.6], [0, 0.9, 0], '#ffe2c0', 2.2);
    // rim / kicker behind the glass
    box(5, 3.2, [0.6, 2.4, -6.5], [0, 0, 0], '#fff0dc', 3);
    // warm floor bounce
    box(14, 14, [0, -2.4, 0], [-Math.PI / 2, 0, 0], '#e6c39a', 1.1);

    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(envScene, 0.02);
    scene.environment = env.texture;
    scene.environmentIntensity = 0.6;
    scene.background = new THREE.Color('#dcbf9d');
    envScene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        (o.material as THREE.Material).dispose();
      }
    });
    return () => {
      env.texture.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

/* ------------------------------------------------------------------ *
 * glass: one closed profile, so the wall has real thickness and the
 * rim catches a highlight the way real glass does
 * ------------------------------------------------------------------ */
function Glass() {
  const geo = useMemo(() => {
    const p: [number, number][] = [
      [0.0, 0.0], [0.3, 0.0], [0.37, 0.004], [0.4, 0.02], [0.425, 0.06],
      [0.465, 0.26], [0.5, 0.6], [0.515, 0.92], [0.518, 0.995],
      [0.5, 1.0], [0.492, 0.92], [0.476, 0.6], [0.442, 0.26], [0.402, 0.062],
      [0.378, 0.028], [0.3, 0.018], [0.0, 0.018],
    ];
    return new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 96);
  }, []);
  return (
    <mesh geometry={geo} castShadow renderOrder={1}>
      <meshPhysicalMaterial
        color="#d8eef2"
        transparent
        opacity={0.1}
        roughness={0.02}
        ior={1.5}
        metalness={0}
        clearcoat={0.12}
        clearcoatRoughness={0.04}
        envMapIntensity={0.22}
        specularIntensity={0.7}
        side={THREE.FrontSide}
        depthWrite={false}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ *
 * the coffee: liquid body, a slightly wavy surface, a meniscus ring
 * ------------------------------------------------------------------ */
function Coffee({ level = 0.5 }: { level?: number }) {
  const ripple = useMemo(() => rippleNormal(), []);
  const surface = useMemo(() => {
    const g = new THREE.CircleGeometry(0.474, 96, 0, Math.PI * 2);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const r = Math.hypot(v.x, v.y);
      const w = Math.sin(v.x * 26) * Math.cos(v.y * 22) * 0.0016 * (1 - r / 0.474);
      pos.setZ(i, w);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <group>
      <mesh position={[0, level / 2 + 0.02, 0]} castShadow>
        <cylinderGeometry args={[0.474, 0.44, level, 96]} />
        <meshPhysicalMaterial
          color="#2a0d05"
          roughness={0.95}
          metalness={0}
          clearcoat={0}
          envMapIntensity={0.02}
        />
      </mesh>
      <mesh geometry={surface} position={[0, level + 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <meshPhysicalMaterial
          color="#1b0803"
          roughness={0.35}
          metalness={0}
          clearcoat={0.7}
          clearcoatRoughness={0.22}
          envMapIntensity={0.25}
          normalMap={ripple}
          normalScale={new THREE.Vector2(0.35, 0.35)}
        />
      </mesh>
      <mesh position={[0, level + 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.472, 0.008, 10, 96]} />
        <meshStandardMaterial color="#2a1006" roughness={0.85} metalness={0} envMapIntensity={0.05} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * ice: rounded cubes, no clearcoat, so they refract instead of mirror
 * ------------------------------------------------------------------ */
function Ice({ level = 0.5 }: { level?: number }) {
  const geo = useMemo(() => new RoundedBoxGeometry(0.24, 0.24, 0.24, 8, 0.05), []);
  const cubes = useMemo(
    () => [
      { p: [0.2, level + 0.08, 0.12], r: [0.3, 0.45, 0.18], s: 1 },
      { p: [-0.21, level + 0.11, -0.06], r: [0.75, 0.12, 0.42], s: 0.92 },
      { p: [0.02, level + 0.2, -0.12], r: [0.45, 0.3, 0.95], s: 0.78 },
    ],
    [level]
  );
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    g.current?.children.forEach((c, i) => {
      const c0 = cubes[i];
      c.position.y = c0.p[1] + Math.sin(t * 0.5 + i * 1.6) * 0.004;
      c.rotation.y = c0.r[1] + Math.sin(t * 0.22 + i) * 0.05;
    });
  });
  return (
    <group ref={g}>
      {cubes.map((c, i) => (
        <group key={i} position={c.p as [number, number, number]} rotation={c.r as [number, number, number]} scale={c.s}>
          <mesh geometry={geo} castShadow renderOrder={2}>
            <meshPhysicalMaterial
              color="#f4fcfd"
              transmission={0.92}
              thickness={0.26}
              roughness={0.04}
              metalness={0}
              clearcoat={1}
              clearcoatRoughness={0.02}
              ior={1.31}
              envMapIntensity={1.8}
              attenuationColor="#bfe0ea"
              attenuationDistance={0.35}
              specularIntensity={1.5}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * pour + splash
 * ------------------------------------------------------------------ */
function Pour({ level = 0.5 }: { level?: number }) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.11, 1.95, 0.02),
        new THREE.Vector3(0.07, 1.7, 0.01),
        new THREE.Vector3(0.01, 1.35, 0.0),
        new THREE.Vector3(-0.01, 1.0, 0.0),
        new THREE.Vector3(0.0, level + 0.06, 0.0),
      ]),
    [level]
  );
  const geo = useMemo(() => {
    const g = new THREE.TubeGeometry(curve, 140, 0.055, 20, false);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const c = new THREE.Vector3();
    const v = new THREE.Vector3();
    const ring = 19;
    for (let i = 0; i < pos.count; i++) {
      const t = Math.min(1, Math.floor(i / ring) / 120);
      const taper = 0.55 + 0.55 * Math.pow(t, 0.75);
      curve.getPointAt(Math.min(0.999, t), c);
      v.fromBufferAttribute(pos, i).sub(c).multiplyScalar(taper).add(c);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, [curve]);

  const drops = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        a: (i / 22) * Math.PI * 2 + Math.random() * 0.2,
        r: 0.1 + Math.random() * 0.36,
        h: 0.02 + Math.random() * 0.22,
        s: 0.008 + Math.random() * 0.022,
        sp: 0.6 + Math.random() * 1.1,
      })),
    []
  );
  const grp = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    grp.current?.children.forEach((c, i) => {
      const d = drops[i];
      const phase = (t * d.sp + i) % 2;
      const rise = Math.sin(Math.min(1, phase) * Math.PI) * d.h;
      c.position.set(Math.cos(d.a) * (d.r + phase * 0.05), level + 0.04 + rise, Math.sin(d.a) * (d.r + phase * 0.05) * 0.75);
      const sc = d.s * (phase > 1 ? 0 : 1);
      c.scale.setScalar(sc);
    });
  });
  return (
    <group>
      <mesh geometry={geo} castShadow>
        <meshPhysicalMaterial color="#5a2a10" roughness={0.08} metalness={0} clearcoat={1} clearcoatRoughness={0.04} envMapIntensity={2.2} attenuationColor="#8a4a1e" transmission={0.35} thickness={0.22} ior={1.35} />
      </mesh>
      <group ref={grp}>
        {drops.map((d, i) => (
          <mesh key={i}>
            <sphereGeometry args={[1, 10, 8]} />
            <meshPhysicalMaterial color="#6b3417" roughness={0.05} metalness={0} clearcoat={1} envMapIntensity={2.2} />
          </mesh>
        ))}
      </group>
      {/* foam where the stream lands */}
      <mesh position={[0, level + 0.025, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.11, 32]} />
        <meshPhysicalMaterial color="#8a5330" roughness={0.55} clearcoat={0.3} transparent opacity={0.75} envMapIntensity={1.2} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * beans
 * ------------------------------------------------------------------ */
function Beans() {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(0.05, 24, 18);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      v.y *= 0.6;
      v.z *= 0.84;
      const crease = Math.exp(-Math.pow(v.x / 0.014, 2)) * 0.02;
      v.y -= crease * Math.sign(v.y || 1);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const spots = useMemo(
    () => [
      [-0.62, 1.42, 0.42, 1.5], [-0.2, 1.62, -0.22, 0.9], [0.42, 1.5, 0.4, 1.1],
      [0.72, 1.18, 0.52, 1.6], [1.02, 1.55, -0.12, 1.0], [1.18, 0.86, 0.3, 1.3],
      [0.3, 0.42, 0.56, 1.2], [-0.42, 0.92, 0.48, 1.4], [-0.72, 0.62, 0.2, 1.0],
      [0.12, 1.82, 0.18, 0.8], [0.86, 1.74, 0.08, 1.2], [1.34, 1.12, 0.14, 0.9],
      [0.55, 0.78, -0.3, 1.1], [-0.3, 1.15, -0.35, 1.3],
    ],
    []
  );
  const grp = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    grp.current?.children.forEach((c, i) => {
      c.rotation.x = spots[i][3] + Math.sin(t * 0.3 + i) * 0.35;
      c.rotation.y = Math.cos(t * 0.24 + i * 1.3) * 0.5;
      c.position.y = spots[i][1] + Math.sin(t * 0.35 + i * 0.8) * 0.03;
    });
  });
  return (
    <group ref={grp}>
      {spots.map((s, i) => (
        <mesh key={i} geometry={geo} position={[s[0], s[1], s[2]]} castShadow>
          <meshPhysicalMaterial
            color={i % 3 === 0 ? '#3d1c0c' : '#2a1207'}
            roughness={0.45}
            clearcoat={0.9}
            clearcoatRoughness={0.22}
            metalness={0.03}
            envMapIntensity={1.4}
            sheen={0.35}
            sheenColor="#6b3a1d"
          />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * kraft cup
 * ------------------------------------------------------------------ */
function useCupTexture() {
  return useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 1024;
    const x = c.getContext('2d')!;
    x.fillStyle = '#c7a67b';
    x.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 5200; i++) {
      const g = 130 + Math.random() * 70;
      x.fillStyle = `rgba(${g},${g - 26},${g - 56},0.07)`;
      x.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2);
    }
    const grad = x.createLinearGradient(0, 780, 0, 1024);
    grad.addColorStop(0, '#2b1e15');
    grad.addColorStop(1, '#20160f');
    x.fillStyle = grad;
    x.beginPath();
    x.moveTo(0, 848);
    x.lineTo(1024, 812);
    x.lineTo(1024, 1024);
    x.lineTo(0, 1024);
    x.closePath();
    x.fill();
    x.save();
    x.translate(512, 470);
    x.rotate(-0.2);
    x.fillStyle = '#241811';
    x.beginPath();
    x.ellipse(0, 0, 92, 128, 0, 0, Math.PI * 2);
    x.fill();
    x.strokeStyle = '#c7a67b';
    x.lineWidth = 14;
    x.beginPath();
    x.moveTo(0, -116);
    x.bezierCurveTo(44, -38, -44, 38, 0, 116);
    x.stroke();
    x.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);
}

function Cup() {
  const tex = useCupTexture();
  return (
    <group position={[1.1, 0.6, 0.04]} rotation={[0.05, Math.PI - 0.3, -0.16]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.38, 0.275, 1.0, 72, 1, true]} />
        <meshStandardMaterial map={tex} roughness={0.82} metalness={0.02} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.275, 48]} />
        <meshStandardMaterial color="#b1916a" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.53, 0]} castShadow>
        <cylinderGeometry args={[0.395, 0.382, 0.085, 72]} />
        <meshStandardMaterial color="#2a1c13" roughness={0.38} metalness={0.06} />
      </mesh>
      <mesh position={[0, 0.578, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.357, 0.032, 14, 72]} />
        <meshStandardMaterial color="#31221a" roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.575, 0]}>
        <cylinderGeometry args={[0.322, 0.322, 0.026, 48]} />
        <meshStandardMaterial color="#221810" roughness={0.5} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * stone plinth with real grain
 * ------------------------------------------------------------------ */
function useStoneMaps() {
  return useMemo(() => {
    const size = 512;
    const make = (fn: (d: ImageData) => void) => {
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d')!;
      const img = ctx.createImageData(size, size);
      fn(img);
      ctx.putImageData(img, 0, 0);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(3, 3);
      return t;
    };
    const color = make((img) => {
      for (let i = 0; i < img.data.length; i += 4) {
        const n = 0.5 + 0.5 * Math.sin(i * 0.0007) * Math.cos(i * 0.00013);
        const v = 196 + n * 22 + (Math.random() - 0.5) * 16;
        img.data[i] = v;
        img.data[i + 1] = v * 0.885;
        img.data[i + 2] = v * 0.755;
        img.data[i + 3] = 255;
      }
    });
    color.colorSpace = THREE.SRGBColorSpace;
    const bump = make((img) => {
      for (let i = 0; i < img.data.length; i += 4) {
        const v = 128 + (Math.random() - 0.5) * 90;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
    });
    return { color, bump };
  }, []);
}

function Plinth() {
  const { color, bump } = useStoneMaps();
  const rock = usePBR('Rock030_2K-JPG', 1.2);
  const geo = useMemo(() => {
    const g = new THREE.CylinderGeometry(1.34, 1.5, 0.4, 128, 10);
    const pos = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const a = Math.atan2(v.z, v.x);
      const r = Math.hypot(v.x, v.z);
      if (r > 0.001) {
        const k = 1 + Math.sin(a * 4.7) * 0.028 + Math.sin(a * 9.3 + 1.2) * 0.014 + Math.cos(v.y * 7) * 0.01;
        v.x *= k;
        v.z *= k;
      }
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <mesh geometry={geo} position={[0.2, -0.36, -0.15]} rotation={[0, 0.4, 0]} receiveShadow castShadow>
      <meshStandardMaterial
        map={rock.map}
        normalMap={rock.normalMap}
        normalScale={new THREE.Vector2(0.9, 0.9)}
        roughnessMap={rock.roughnessMap}
        roughness={1}
        metalness={0}
      />
    </mesh>
  );
}

function Ground() {
  const g = usePBR('Concrete034_2K-JPG', 4);
  return (
    <mesh position={[0, -0.56, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[16, 64]} />
      <meshStandardMaterial map={g.map} normalMap={g.normalMap} normalScale={new THREE.Vector2(0.6, 0.6)} roughnessMap={g.roughnessMap} roughness={1} metalness={0} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ *
 * contact shadow
 * ------------------------------------------------------------------ */
function ContactShadow() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const x = c.getContext('2d')!;
    const g = x.createRadialGradient(128, 128, 6, 128, 128, 126);
    g.addColorStop(0, 'rgba(58,36,20,0.85)');
    g.addColorStop(0.45, 'rgba(58,36,20,0.38)');
    g.addColorStop(1, 'rgba(58,36,20,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
  return (
    <mesh position={[-0.22, 0.004, 0.02]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[1.5, 1.5]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} opacity={0.9} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ *
 * assembly
 * ------------------------------------------------------------------ */
export function StillLife() {
  const root = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const LEVEL = 0.46;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const k = 1 - Math.pow(0.0015, dt);
    if (inner.current) {
      inner.current.rotation.y += (state.pointer.x * 0.1 - inner.current.rotation.y) * k;
      inner.current.rotation.x += (-state.pointer.y * 0.045 - inner.current.rotation.x) * k;
      inner.current.position.y += (Math.sin(t * 0.5) * 0.01 - inner.current.position.y) * k;
    }
    if (root.current) {
      const scroll = typeof window !== 'undefined' ? Math.min(1, window.scrollY / Math.max(1, window.innerHeight)) : 0;
      root.current.position.y += (scroll * 0.5 - root.current.position.y) * k;
      root.current.position.x += (1.0 - scroll * 0.12 - root.current.position.x) * k;
    }
  });

  return (
    <group ref={root} position={[1.0, 0, 0]}>
      <group ref={inner}>
        <Ground />
        <Plinth />
        <ContactShadow />
        <group position={[-0.22, 0.02, 0.02]} rotation={[0, 0.16, 0]}>
          <Glass />
          <mesh position={[0, 0.998, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.505, 0.012, 12, 96]} />
            <meshPhysicalMaterial color="#ffffff" roughness={0.05} metalness={0} clearcoat={1} envMapIntensity={2.4} transparent opacity={0.75} />
          </mesh>
          <mesh position={[0, 0.012, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.4, 0.014, 12, 72]} />
            <meshPhysicalMaterial color="#ffffff" roughness={0.08} metalness={0} clearcoat={1} envMapIntensity={2} transparent opacity={0.6} />
          </mesh>
          <Coffee level={LEVEL} />
          <Ice level={LEVEL} />
          <Pour level={LEVEL} />
        </group>
        <Cup />
        <Beans />
      </group>
    </group>
  );
}

export function Lights() {
  return (
    <>
      <ambientLight intensity={0.28} color="#ffe6c8" />
      <directionalLight
        position={[3.0, 4.2, 2.4]}
        intensity={2.4}
        color="#fff3e2"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <directionalLight position={[-3.6, 1.6, 1.9]} intensity={0.5} color="#ffd9b2" />
      <directionalLight position={[0.4, 2.2, -4.2]} intensity={1.1} color="#fff0da" />
      <directionalLight position={[-2.2, 2.6, -3.0]} intensity={1.2} color="#fff6ec" />
      <directionalLight position={[2.8, 0.8, -2.4]} intensity={0.5} color="#ffd9b8" />
    </>
  );
}

export { Env };
