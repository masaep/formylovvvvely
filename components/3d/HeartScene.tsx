"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import HeartPieces from "./HeartPieces";
import * as THREE from "three";

interface HeartSceneProps {
  assembled: boolean[];
  isComplete: boolean;
}

export default function HeartScene({ assembled, isComplete }: HeartSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      gl={{
        antialias: true,
        localClippingEnabled: true, // Required for clipping planes
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
      }}
      dpr={[1, 1.5]} // Mobile performance — cap at 1.5x
      shadows={false} // Disable shadows for mobile perf
      style={{ background: "transparent" }}
      aria-label="Interactive 3D heart"
    >
      {/* Lighting */}
      <ambientLight intensity={0.8} color="#FFE4EC" />
      <directionalLight
        position={[3, 5, 3]}
        intensity={1.2}
        color="#FFF0F4"
      />
      <pointLight position={[-3, -2, 2]} intensity={0.5} color="#C98297" />
      <pointLight position={[0, 3, -2]} intensity={0.3} color="#F8DDE5" />

      {/* Heart */}
      <HeartPieces assembled={assembled} isComplete={isComplete} />

      {/* 360° controls — touch & mouse */}
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI * 5 / 6}
        autoRotate={false}
        makeDefault
      />
    </Canvas>
  );
}
