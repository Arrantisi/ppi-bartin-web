"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { LandingColors } from "@/hooks/use-css-var-colors";

type PlantProps = {
  colors: LandingColors;
  position: [number, number, number];
  scale?: number;
  potVariant?: "burgundy" | "cream";
  reduced: boolean;
  staggerIndex?: number;
};

const LEAF_CLUSTERS: Array<{
  pos: [number, number, number];
  radius: number;
  light?: boolean;
}> = [
  { pos: [0, 2.08, 0], radius: 0.44 },
  { pos: [-0.36, 1.84, 0.18], radius: 0.36, light: true },
  { pos: [0.38, 1.88, -0.14], radius: 0.38 },
  { pos: [0.16, 2.34, 0.12], radius: 0.33, light: true },
  { pos: [-0.22, 2.26, -0.22], radius: 0.32 },
  { pos: [0.28, 1.62, 0.28], radius: 0.3, light: true },
  { pos: [-0.32, 1.56, -0.2], radius: 0.29 },
  { pos: [0, 1.72, 0.36], radius: 0.28 },
];

export function Plant({
  colors,
  position,
  scale = 1,
  potVariant = "burgundy",
  reduced,
  staggerIndex = 3,
}: PlantProps) {
  const groupRef = useRef<THREE.Group>(null);
  const foliageRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const rustleRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;

    if (groupRef.current) {
      if (reduced) {
        groupRef.current.position.y = position[1];
        groupRef.current.scale.setScalar(scale);
      } else {
        const delay = 0.15 + staggerIndex * 0.12;
        const ready = elapsedRef.current >= delay;
        const targetY = ready ? position[1] : position[1] - 0.35;
        const targetScale = ready ? scale : scale * 0.9;

        groupRef.current.position.y = THREE.MathUtils.damp(
          groupRef.current.position.y,
          targetY,
          5,
          dt,
        );
        const nextScale = THREE.MathUtils.damp(
          groupRef.current.scale.x,
          targetScale,
          5,
          dt,
        );
        groupRef.current.scale.setScalar(nextScale);
      }
    }

    if (foliageRef.current) {
      if (reduced) {
        foliageRef.current.rotation.z = 0;
        foliageRef.current.rotation.x = 0;
        return;
      }

      rustleRef.current = THREE.MathUtils.damp(
        rustleRef.current,
        hovered ? 1 : 0,
        4,
        dt,
      );

      const t = state.clock.elapsedTime;
      const amp = 0.025 + rustleRef.current * 0.07;
      const freq = 1.1 + rustleRef.current * 4.5;
      foliageRef.current.rotation.z = Math.sin(t * freq + staggerIndex) * amp;
      foliageRef.current.rotation.x =
        Math.cos(t * (freq * 0.85) + staggerIndex) * (amp * 0.6);
    }
  });

  const potColor =
    potVariant === "cream" ? colors.cream : colors.burgundyDeep;

  return (
    <group
      ref={groupRef}
      position={[position[0], reduced ? position[1] : position[1] - 0.35, position[2]]}
      scale={reduced ? scale : scale * 0.9}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Pot */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.23, 0.56, 20]} />
        <meshStandardMaterial color={potColor} roughness={0.78} />
      </mesh>

      {/* Tanah pot */}
      <mesh position={[0, 0.54, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.04, 18]} />
        <meshStandardMaterial color={colors.surface} roughness={0.95} />
      </mesh>

      {/* Batang utama */}
      <mesh position={[0, 1.12, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.075, 1.28, 10]} />
        <meshStandardMaterial color={colors.wood} roughness={0.85} />
      </mesh>

      {/* Cabang kecil */}
      <mesh position={[-0.14, 1.48, 0.06]} rotation={[0.1, 0, 0.45]} castShadow>
        <cylinderGeometry args={[0.022, 0.036, 0.52, 8]} />
        <meshStandardMaterial color={colors.wood} roughness={0.85} />
      </mesh>
      <mesh position={[0.16, 1.54, -0.05]} rotation={[-0.1, 0, -0.42]} castShadow>
        <cylinderGeometry args={[0.022, 0.034, 0.5, 8]} />
        <meshStandardMaterial color={colors.wood} roughness={0.85} />
      </mesh>

      {/* Rumpun daun yang bergoyang */}
      <group ref={foliageRef}>
        {LEAF_CLUSTERS.map((leaf, idx) => (
          <mesh key={idx} position={leaf.pos} castShadow receiveShadow>
            <icosahedronGeometry args={[leaf.radius, 1]} />
            <meshStandardMaterial
              color={leaf.light ? colors.leafLight : colors.leaf}
              roughness={0.82}
              flatShading
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
