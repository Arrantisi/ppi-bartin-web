"use client";

import { useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { LandingColors } from "@/hooks/use-css-var-colors";

type SofaProps = {
  colors: LandingColors;
  position: [number, number, number];
  rotation?: [number, number, number];
  reduced: boolean;
  staggerIndex?: number;
};

export function Sofa({
  colors,
  position,
  rotation = [0, 0.38, 0],
  reduced,
  staggerIndex = 0,
}: SofaProps) {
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
      {/* Kaki kayu sofa */}
      {(
        [
          [-1.08, 0.11, 0.36],
          [1.08, 0.11, 0.36],
          [-1.08, 0.11, -0.36],
          [1.08, 0.11, -0.36],
        ] as [number, number, number][]
      ).map((pos, idx) => (
        <mesh key={idx} position={pos} castShadow receiveShadow>
          <cylinderGeometry args={[0.04, 0.028, 0.22, 10]} />
          <meshStandardMaterial color={colors.wood} roughness={0.7} />
        </mesh>
      ))}

      {/* Rangka dasar sofa */}
      <RoundedBox
        args={[2.42, 0.24, 0.96]}
        radius={0.06}
        smoothness={4}
        position={[0, 0.33, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.burgundyDeep} roughness={0.88} />
      </RoundedBox>

      {/* Sandaran belakang */}
      <RoundedBox
        args={[2.42, 0.72, 0.24]}
        radius={0.08}
        smoothness={4}
        position={[0, 0.76, -0.38]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.burgundy} roughness={0.86} />
      </RoundedBox>

      {/* Sandaran tangan kiri & kanan */}
      <RoundedBox
        args={[0.24, 0.52, 0.96]}
        radius={0.08}
        smoothness={4}
        position={[-1.12, 0.62, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.burgundy} roughness={0.86} />
      </RoundedBox>
      <RoundedBox
        args={[0.24, 0.52, 0.96]}
        radius={0.08}
        smoothness={4}
        position={[1.12, 0.62, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.burgundy} roughness={0.86} />
      </RoundedBox>

      {/* 3 bantalan duduk burgundy */}
      {[-0.68, 0, 0.68].map((x, idx) => (
        <RoundedBox
          key={idx}
          args={[0.66, 0.18, 0.74]}
          radius={0.06}
          smoothness={4}
          position={[x, 0.52, 0.07]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={colors.burgundy} roughness={0.85} />
        </RoundedBox>
      ))}

      {/* 2 bantal lempar butter cream */}
      <RoundedBox
        args={[0.38, 0.34, 0.14]}
        radius={0.06}
        smoothness={4}
        position={[-0.78, 0.78, -0.17]}
        rotation={[-0.14, 0.22, 0.12]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.cream} roughness={0.88} />
      </RoundedBox>
      <RoundedBox
        args={[0.36, 0.32, 0.13]}
        radius={0.06}
        smoothness={4}
        position={[0.74, 0.76, -0.17]}
        rotation={[-0.12, -0.25, -0.1]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={colors.cream} roughness={0.88} />
      </RoundedBox>

      {/* Side table kecil di samping sofa + tumpukan buku */}
      <group position={[1.64, 0, 0.08]}>
        {/* Permukaan meja bundar */}
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.045, 24]} />
          <meshStandardMaterial color={colors.wood} roughness={0.62} />
        </mesh>

        {/* 3 kaki meja ramping */}
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(angle) * 0.2, 0.28, Math.sin(angle) * 0.2]}
            castShadow
          >
            <cylinderGeometry args={[0.02, 0.016, 0.56, 8]} />
            <meshStandardMaterial color={colors.wood} roughness={0.68} />
          </mesh>
        ))}

        {/* Tumpukan buku di atas side table */}
        <mesh
          position={[-0.04, 0.61, 0.02]}
          rotation={[0, 0.25, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.24, 0.055, 0.18]} />
          <meshStandardMaterial color={colors.burgundyDeep} roughness={0.8} />
        </mesh>
        <mesh
          position={[-0.03, 0.66, 0.01]}
          rotation={[0, -0.15, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.2, 0.045, 0.15]} />
          <meshStandardMaterial color={colors.cream} roughness={0.82} />
        </mesh>
      </group>
    </group>
  );
}
