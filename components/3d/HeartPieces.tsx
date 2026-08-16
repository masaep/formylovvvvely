"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSpring, animated } from "@react-spring/three";

// ── Heart geometry builder ──────────────────────────────────────────────────
function buildHeartGeometry(scale: number = 1, depth: number = 0.3): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const s = scale;

  shape.moveTo(0, s * 0.4);
  shape.bezierCurveTo(0, s * 0.4, -s * 0.1, s * 0.7, -s * 0.5, s * 0.7);
  shape.bezierCurveTo(-s * 1.0, s * 0.7, -s * 1.0, s * 0.1, -s * 0.5, -s * 0.15);
  shape.bezierCurveTo(-s * 0.25, -s * 0.35, 0, -s * 0.6, 0, -s * 0.8);
  shape.bezierCurveTo(0, -s * 0.6, s * 0.25, -s * 0.35, s * 0.5, -s * 0.15);
  shape.bezierCurveTo(s * 1.0, s * 0.1, s * 1.0, s * 0.7, s * 0.5, s * 0.7);
  shape.bezierCurveTo(s * 0.1, s * 0.7, 0, s * 0.4, 0, s * 0.4);

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 4,
    curveSegments: 32,
  });
}

// Positions when pieces are scattered (before assembly)
const SCATTER_POSITIONS: [number, number, number][] = [
  [-1.6, 1.0, -0.4],
  [1.6, 1.0, 0.3],
  [-1.6, -1.2, 0.4],
  [1.6, -1.2, -0.3],
  [0, 2.0, 0.2],
];

// Target positions (assembled) — all at origin
const TARGET_POSITIONS: [number, number, number][] = [
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
  [0, 0, 0],
];

// Colors per piece — gradual from light to deep
const PIECE_COLORS = ["#F0C8D5", "#DDA8B8", "#C98297", "#B07080", "#7A4053"];

// Clipping planes to split heart into 5 visible fragments
// Each piece uses different clipping so they visually scatter
const CLIP_SETS: THREE.Plane[][] = [
  // top-left quadrant
  [new THREE.Plane(new THREE.Vector3(1, 0, 0), 0.05), new THREE.Plane(new THREE.Vector3(0, -1, 0), 0.1)],
  // top-right quadrant
  [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.05), new THREE.Plane(new THREE.Vector3(0, -1, 0), 0.1)],
  // bottom-left quadrant
  [new THREE.Plane(new THREE.Vector3(1, 0, 0), 0.05), new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.1)],
  // bottom-right quadrant
  [new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0.05), new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.1)],
  // top cap
  [new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.4)],
];

interface HeartPieceProps {
  index: number;
  assembled: boolean;
  isComplete: boolean;
}

const AnimatedMesh = animated("mesh");

function HeartPiece({ index, assembled, isComplete }: HeartPieceProps) {
  const geom = useMemo(() => buildHeartGeometry(0.6, 0.28), []);

  const { position } = useSpring({
    position: assembled ? TARGET_POSITIONS[index] : SCATTER_POSITIONS[index],
    config: { tension: 55, friction: 18, mass: 1.4 },
  });

  const { scale } = useSpring({
    scale: isComplete ? 1.1 : assembled ? 1.0 : 0.88,
    config: { tension: 80, friction: 14 },
  });

  return (
    <AnimatedMesh
      position={position as unknown as [number, number, number]}
      scale={scale}
      geometry={geom}
    >
      <meshPhysicalMaterial
        color={PIECE_COLORS[index]}
        roughness={0.25}
        metalness={0.05}
        clearcoat={0.7}
        clearcoatRoughness={0.2}
        clippingPlanes={assembled ? [] : CLIP_SETS[index]}
        clipShadows
        side={THREE.DoubleSide}
      />
    </AnimatedMesh>
  );
}

interface HeartPiecesProps {
  assembled: boolean[];
  isComplete: boolean;
}

export default function HeartPieces({ assembled, isComplete }: HeartPiecesProps) {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!isComplete) {
      // Gentle idle rotation when not complete
      groupRef.current.rotation.y += delta * 0.12;
    } else {
      // Celebratory spin when complete
      groupRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {Array.from({ length: 5 }, (_, i) => (
        <HeartPiece
          key={i}
          index={i}
          assembled={assembled[i]}
          isComplete={isComplete}
        />
      ))}
    </group>
  );
}
