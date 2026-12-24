'use client';

import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom, DepthOfField, Vignette, Noise } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { useEffect } from 'react';
import * as THREE from 'three';
import { StillLife, Lights, Env } from './StillLife';

function Rig() {
  const { camera } = useThree();
  useEffect(() => {
    camera.lookAt(new THREE.Vector3(0.55, 0.92, 0));
  }, [camera]);
  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.002, dt);
    const targetX = state.pointer.x * 0.16;
    const targetY = 1.25 - state.pointer.y * 0.08;
    camera.position.x += (targetX - camera.position.x) * k;
    camera.position.y += (targetY - camera.position.y) * k;
    camera.lookAt(new THREE.Vector3(0.55, 0.92, 0));
  });
  return null;
}

export default function HeroCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      camera={{ fov: 34, position: [0, 1.25, 4.7], near: 0.1, far: 60 }}
      style={{ background: 'transparent' }}
      onCreated={({ gl }) => {
        gl.transmissionResolutionScale = 2;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <Env />
      <Lights />
      <Rig />
      <StillLife />
      <EffectComposer multisampling={0}>
        <DepthOfField focusDistance={0.02} focalLength={0.02} bokehScale={1.5} />
        <Bloom intensity={0.16} luminanceThreshold={1.0} luminanceSmoothing={0.15} mipmapBlur />
        <Vignette offset={0.32} darkness={0.55} />
        <Noise opacity={0.03} blendFunction={BlendFunction.OVERLAY} />
      </EffectComposer>
    </Canvas>
  );
}
