"use client";

import { useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { LandingColors } from "@/hooks/use-css-var-colors";

type ArmchairProps = {
  colors: LandingColors;
  position: [number, number, number];
  rotation?: [number, number, number];
  reduced: boolean;
  staggerIndex?: number;
};

export function Armchair({
  colors,
  position,
  rotation = [0, -0.48, 0],
  reduced,
  staggerIndex = 1,
}: ArmchairProps) {
  const groupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;

    if (!groupRef.current) return;
    if (reduced) {
      groupRef.current.position.y = position[1];
      groupRef.current.scale.setScalar(1);
      return;
    }

    const delay = 0.15 + staggerIndex * 0.12;
    const ready = elapsedRef.current >= delay;
    const targetY = ready ? position[1] : position[1] - 0.35;
    const targetScale = ready ? 1 : 0.92;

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
  });

  return (
    <group
      ref={groupRef}
      position={[position[0], reduced ? position[1] : position[1] - 0.35, position[2]]}
      rotation={rotation}
      scale={reduced ? 1 : 0.92}
    >
      {/* Kaki kayu */}
      {(
        [
          [-0.42, 0.13, 0.34],
          [0.42, 0.13, 0.34],
          [-0.42, 0.13, -0.34],
          [0.42, 0.13, -0.34],
        ] as [number, number, number][]
      ).map((pos, idx) => (
        <mesh key={idx} position={pos} castShadow receiveShadow>
          <cylinderGeometry args={[0.036, 0.025, 0.26, 10]} />
          <meshStandardMaterial color={colors.wood} roughness={0.7} />
        </mesh>
      ))}

      {/* Dudukan butter cream */}
      <RoundedBox
        args={[1.04, 0.24, 0.92]}
        radius={0.07}
        smoothness={4}
        position={[0, 0.38, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.cream} roughness={0.86} />
      </RoundedBox>

      {/* Sandaran belakang butter cream */}
      <RoundedBox
        args={[1.04, 0.68, 0.22]}
        radius={0.08}
        smoothness={4}
        position={[0, 0.78, -0.35]}
        rotation={[-0.1, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.cream} roughness={0.86} />
      </RoundedBox>

      {/* Sandaran tangan kiri & kanan */}
      <RoundedBox
        args={[0.18, 0.44, 0.86]}
        radius={0.07}
        smoothness={4}
        position={[-0.46, 0.62, 0.02]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.cream} roughness={0.86} />
      </RoundedBox>
      <RoundedBox
        args={[0.18, 0.44, 0.86]}
        radius={0.07}
        smoothness={4}
        position={[0.46, 0.62, 0.02]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.cream} roughness={0.86} />
      </RoundedBox>

      {/* Bantal aksen burgundy */}
      <RoundedBox
        args={[0.42, 0.34, 0.13]}
        radius={0.06}
        smoothness={4}
        position={[0.04, 0.72, -0.15]}
        rotation={[-0.18, -0.12, 0.08]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.burgundy} roughness={0.85} />
      </RoundedBox>
    </group>
  );
}
