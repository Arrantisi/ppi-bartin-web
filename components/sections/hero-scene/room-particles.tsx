"use client";

import { Sparkles } from "@react-three/drei";
import type { LandingColors } from "@/hooks/use-css-var-colors";

type RoomParticlesProps = {
  colors: LandingColors;
  reduced: boolean;
  lampOn: boolean;
};

export function RoomParticles({
  colors,
  reduced,
  lampOn,
}: RoomParticlesProps) {
  return (
    <group>
      {/* Partikel debu lembut di seluruh ruang */}
      <Sparkles
        count={85}
        scale={[12, 6, 6]}
        position={[0, 0.6, 0]}
        size={2.1}
        speed={reduced ? 0 : 0.3}
        noise={0.4}
        color={colors.cream}
        opacity={lampOn ? 0.55 : 0.22}
      />

      {/* Partikel kilau lebih rapat di dalam kerucut cahaya lampu */}
      <Sparkles
        count={42}
        scale={[3.4, 4.2, 2.8]}
        position={[0, 0.9, 0]}
        size={2.6}
        speed={reduced ? 0 : 0.45}
        noise={0.35}
        color={colors.lampGlow}
        opacity={lampOn ? 0.72 : 0.08}
      />
    </group>
  );
}
