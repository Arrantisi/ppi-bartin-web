"use client";

import { useEffect, useRef, useState } from "react";
import { SpotLight } from "@react-three/drei";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import * as THREE from "three";
import type { LandingColors } from "@/hooks/use-css-var-colors";

type LampProps = {
  colors: LandingColors;
  reduced: boolean;
  isOn: boolean;
  onToggle: () => void;
};

export function Lamp({ colors, reduced, isOn, onToggle }: LampProps) {
  const pivotRef = useRef<THREE.Group>(null);
  const spotRef = useRef<THREE.SpotLight>(null);
  const pointRef = useRef<THREE.PointLight>(null);
  const bulbMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const elapsedRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [target] = useState(() => new THREE.Object3D());

  useEffect(() => {
    document.body.style.cursor = hovered ? "pointer" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    elapsedRef.current += dt;

    if (pivotRef.current) {
      if (reduced) {
        pivotRef.current.rotation.z = 0;
      } else {
        const t = state.clock.elapsedTime;
        pivotRef.current.rotation.z = Math.sin(t * 0.6) * 0.04;
      }
    }

    // Entrance "lampu menyala" dengan flicker ringan di awal (~0.9 detik)
    let bootFactor = 1;
    if (!reduced && elapsedRef.current < 1.0) {
      const e = elapsedRef.current;
      if (e < 0.16) {
        bootFactor = 0.05;
      } else if (e < 0.24) {
        bootFactor = 0.65;
      } else if (e < 0.32) {
        bootFactor = 0.25;
      } else if (e < 0.42) {
        bootFactor = 0.85;
      } else {
        bootFactor = THREE.MathUtils.clamp((e - 0.35) / 0.55, 0.4, 1);
      }
    }

    const baseSpot = isOn ? 18 : 0;
    const basePoint = isOn ? 2.4 : 0;
    const hoverBoost = hovered && isOn ? 0.55 : 0;
    const targetSpot = baseSpot * bootFactor;
    const targetPoint = basePoint * bootFactor;
    const targetEmissive = isOn ? (2.2 + hoverBoost) * bootFactor : 0.06;

    if (spotRef.current) {
      spotRef.current.intensity = THREE.MathUtils.damp(
        spotRef.current.intensity,
        targetSpot,
        6,
        dt,
      );
    }

    if (pointRef.current) {
      pointRef.current.intensity = THREE.MathUtils.damp(
        pointRef.current.intensity,
        targetPoint,
        6,
        dt,
      );
    }

    if (bulbMatRef.current) {
      bulbMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        bulbMatRef.current.emissiveIntensity,
        targetEmissive,
        7,
        dt,
      );
    }
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onToggle();
  };

  return (
    <group>
      <primitive object={target} position={[0, -1.6, 0]} />

      <group ref={pivotRef} position={[0, 3.65, 0]}>
        {/* Kabel gantung */}
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.72, 12]} />
          <meshStandardMaterial
            color={colors.surface}
            roughness={0.7}
            metalness={0.3}
          />
        </mesh>

        {/* Dudukan atas kap lampu */}
        <mesh position={[0, -0.72, 0]}>
          <cylinderGeometry args={[0.075, 0.095, 0.14, 18]} />
          <meshStandardMaterial
            color={colors.burgundyDeep}
            roughness={0.5}
            metalness={0.35}
          />
        </mesh>

        {/* Area interaktif kap lampu */}
        <group
          position={[0, -0.98, 0]}
          onClick={handleClick}
          onPointerOver={(event) => {
            event.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
        >
          {/* Kap luar burgundy */}
          <mesh castShadow>
            <coneGeometry args={[0.52, 0.42, 32, 1, true]} />
            <meshStandardMaterial
              color={colors.burgundy}
              roughness={0.55}
              metalness={0.15}
              side={THREE.FrontSide}
            />
          </mesh>

          {/* Kap dalam butter cream */}
          <mesh scale={[0.985, 0.985, 0.985]}>
            <coneGeometry args={[0.52, 0.42, 32, 1, true]} />
            <meshStandardMaterial
              color={colors.cream}
              emissive={colors.lampGlow}
              emissiveIntensity={isOn ? 0.35 : 0.02}
              roughness={0.65}
              side={THREE.BackSide}
            />
          </mesh>

          {/* Bohlam */}
          <mesh position={[0, -0.09, 0]}>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshStandardMaterial
              ref={bulbMatRef}
              color={colors.cream}
              emissive={colors.lampGlow}
              emissiveIntensity={0.2}
              roughness={0.25}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Sorotan volumetrik ke judul & CTA */}
        <SpotLight
          ref={spotRef}
          position={[0, -1.08, 0]}
          target={target}
          castShadow
          distance={12}
          angle={0.56}
          attenuation={6.2}
          anglePower={4.2}
          penumbra={0.65}
          radiusTop={0.14}
          radiusBottom={3.6}
          opacity={isOn ? 0.42 : 0}
          intensity={0}
          color={colors.lampGlow}
        />

        {/* Cahaya ambient hangat di sekitar kap */}
        <pointLight
          ref={pointRef}
          position={[0, -1.18, 0]}
          distance={11}
          decay={1.8}
          intensity={0}
          color={colors.lampGlow}
        />
      </group>
    </group>
  );
}
