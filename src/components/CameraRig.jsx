import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export function CameraRig({ progressRef }) {
  const { camera } = useThree();
  const t = useRef(0);
  const current = useRef(new THREE.Vector3(0, 0.9, 2.6));
  const lookCurrent = useRef(new THREE.Vector3(0, 0.35, 0));

  useFrame((_, delta) => {
    t.current += delta;
    const p = progressRef.current;

    // base cinematic arc: pulls in and slightly up as the lid opens
    const targetPos = new THREE.Vector3(
      THREE.MathUtils.lerp(0.55, -0.15, p),
      THREE.MathUtils.lerp(0.55, 0.62, p),
      THREE.MathUtils.lerp(2.5, 1.15, p)
    );

    // tiny ambient orbit + drift, never distracting
    targetPos.x += Math.sin(t.current * 0.12) * 0.05;
    targetPos.y += Math.sin(t.current * 0.09) * 0.02;

    current.current.lerp(targetPos, 0.04);
    camera.position.copy(current.current);

    const targetLook = new THREE.Vector3(0, THREE.MathUtils.lerp(0.15, 0.42, p), 0);
    lookCurrent.current.lerp(targetLook, 0.05);
    camera.lookAt(lookCurrent.current);
  });

  return null;
}
