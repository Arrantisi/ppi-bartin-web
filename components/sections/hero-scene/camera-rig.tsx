"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type CameraRigProps = {
  reduced: boolean;
};

export function CameraRig({ reduced }: CameraRigProps) {
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (reduced) {
      state.camera.position.set(0, 1.4, 8);
      state.camera.lookAt(0, 0.6, 0);
      return;
    }

    const targetX = state.pointer.x * 0.6;
    const targetY = 1.4 + state.pointer.y * 0.3;

    state.camera.position.x = THREE.MathUtils.damp(
      state.camera.position.x,
      targetX,
      3.5,
      dt,
    );
    state.camera.position.y = THREE.MathUtils.damp(
      state.camera.position.y,
      targetY,
      3.5,
      dt,
    );
    state.camera.lookAt(0, 0.6, 0);
  });

  return null;
}
