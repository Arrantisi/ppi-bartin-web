"use client";

import { Suspense, useState } from "react";
import { ContactShadows } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useReducedMotion } from "motion/react";
import { useCssVarColors, type LandingColors } from "@/hooks/use-css-var-colors";
import { Armchair } from "./armchair";
import { CameraRig } from "./camera-rig";
import { CoffeeTable } from "./coffee-table";
import { Lamp } from "./lamp";
import { Plant } from "./plant";
import { RoomParticles } from "./room-particles";
import { Sofa } from "./sofa";

type HeroSceneProps = {
  active: boolean;
};

type RoomContentsProps = {
  colors: LandingColors;
  reduced: boolean;
  lampOn: boolean;
  onToggleLamp: () => void;
};

function RoomContents({
  colors,
  reduced,
  lampOn,
  onToggleLamp,
}: RoomContentsProps) {
  const { viewport } = useThree();
  const isMobile = viewport.width < 7;
  const furnitureScale = Math.min(1, viewport.width / 13);

  return (
    <>
      <fog attach="fog" args={[colors.bg, 9, 22]} />

      {/* Cahaya dasar sangat redup agar sorotan lampu gantung jadi pusat */}
      <ambientLight intensity={lampOn ? 0.22 : 0.1} color={colors.lampGlow} />
      <hemisphereLight
        args={[colors.cream, colors.bg, lampOn ? 0.28 : 0.12]}
      />
      <directionalLight
        position={[-4, 5, 4]}
        intensity={lampOn ? 0.35 : 0.14}
        color={colors.cream}
      />

      <CameraRig reduced={reduced} />

      <Lamp
        colors={colors}
        reduced={reduced}
        isOn={lampOn}
        onToggle={onToggleLamp}
      />

      <RoomParticles colors={colors} reduced={reduced} lampOn={lampOn} />

      {/* Furnitur ruang keluarga dengan skala responsif */}
      <group scale={furnitureScale}>
        <Sofa
          colors={colors}
          position={isMobile ? [-2.75, -1.85, -0.7] : [-3.6, -1.75, -0.5]}
          rotation={[0, isMobile ? 0.42 : 0.35, 0]}
          reduced={reduced}
          staggerIndex={0}
        />

        {!isMobile && (
          <Armchair
            colors={colors}
            position={[3.4, -1.75, -0.2]}
            rotation={[0, -0.45, 0]}
            reduced={reduced}
            staggerIndex={1}
          />
        )}

        <CoffeeTable
          colors={colors}
          position={isMobile ? [0, -1.85, 1.1] : [0, -1.75, 1.25]}
          reduced={reduced}
          staggerIndex={2}
        />

        {/* Pohon indoor tinggi di sisi kanan belakang armchair */}
        <Plant
          colors={colors}
          position={isMobile ? [2.85, -1.85, -1.15] : [4.65, -1.75, -1.45]}
          scale={isMobile ? 1.05 : 1.2}
          potVariant="burgundy"
          reduced={reduced}
          staggerIndex={3}
        />

        {/* Tanaman hijau kecil di dekat sofa agar sisi kiri juga sejuk */}
        {!isMobile && (
          <Plant
            colors={colors}
            position={[-4.85, -1.75, -1.4]}
            scale={0.9}
            potVariant="cream"
            reduced={reduced}
            staggerIndex={4}
          />
        )}

        {/* Lantai ruang */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, isMobile ? -1.85 : -1.75, 0]}
          receiveShadow
        >
          <planeGeometry args={[40, 40]} />
          <meshStandardMaterial color={colors.surface} roughness={0.95} />
        </mesh>

        <ContactShadows
          position={[0, isMobile ? -1.84 : -1.74, 0]}
          opacity={0.5}
          scale={16}
          blur={2.5}
          far={4.5}
          color={colors.bg}
        />
      </group>
    </>
  );
}

export default function HeroScene({ active }: HeroSceneProps) {
  const colors = useCssVarColors();
  const reduced = Boolean(useReducedMotion());
  const [lampOn, setLampOn] = useState(true);

  if (!colors.bg) {
    return null;
  }

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.4, 8], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? "always" : "never"}
      className="h-full w-full"
    >
      <Suspense fallback={null}>
        <RoomContents
          colors={colors}
          reduced={reduced}
          lampOn={lampOn}
          onToggleLamp={() => setLampOn((prev) => !prev)}
        />
      </Suspense>
    </Canvas>
  );
}
