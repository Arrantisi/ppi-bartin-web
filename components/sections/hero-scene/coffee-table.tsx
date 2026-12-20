"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { LandingColors } from "@/hooks/use-css-var-colors";

type CoffeeTableProps = {
  colors: LandingColors;
  position: [number, number, number];
  reduced: boolean;
  staggerIndex?: number;
};

export function CoffeeTable({
  colors,
  position,
  reduced,
  staggerIndex = 2,
}: CoffeeTableProps) {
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
    const targetY = ready ? position[1] : position[1] - 0.3;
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
      position={[position[0], reduced ? position[1] : position[1] - 0.3, position[2]]}
      scale={reduced ? 1 : 0.92}
    >
      {/* Karpet bundar lembut di bawah meja */}
      <mesh position={[0, 0.012, -0.25]} receiveShadow>
        <cylinderGeometry args={[2.15, 2.15, 0.024, 48]} />
        <meshStandardMaterial color={colors.surface} roughness={0.96} />
      </mesh>
      <mesh position={[0, 0.015, -0.25]} receiveShadow>
        <ringGeometry args={[1.82, 1.9, 48]} />
        <meshStandardMaterial
          color={colors.cream}
          transparent
          opacity={0.14}
          roughness={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Daun meja kayu bundar */}
      <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.74, 0.72, 0.055, 32]} />
        <meshStandardMaterial color={colors.wood} roughness={0.6} />
      </mesh>

      {/* 4 kaki meja miring ringan */}
      {[
        Math.PI * 0.25,
        Math.PI * 0.75,
        Math.PI * 1.25,
        Math.PI * 1.75,
      ].map((angle, idx) => (
        <mesh
          key={idx}
          position={[Math.cos(angle) * 0.45, 0.22, Math.sin(angle) * 0.45]}
          castShadow
        >
          <cylinderGeometry args={[0.026, 0.018, 0.44, 10]} />
          <meshStandardMaterial color={colors.wood} roughness={0.68} />
        </mesh>
      ))}

      {/* Buku di atas meja */}
      <mesh
        position={[-0.18, 0.49, 0.08]}
        rotation={[0, 0.3, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.3, 0.045, 0.22]} />
        <meshStandardMaterial color={colors.burgundy} roughness={0.78} />
      </mesh>
      <mesh
        position={[-0.16, 0.53, 0.07]}
        rotation={[0, -0.1, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.25, 0.035, 0.18]} />
        <meshStandardMaterial color={colors.cream} roughness={0.82} />
      </mesh>

      {/* Mug hangat */}
      <group position={[0.24, 0.525, -0.06]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.062, 0.054, 0.11, 18]} />
          <meshStandardMaterial color={colors.cream} roughness={0.4} />
        </mesh>
        <mesh position={[0.068, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.032, 0.01, 10, 18, Math.PI]} />
          <meshStandardMaterial color={colors.cream} roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}
