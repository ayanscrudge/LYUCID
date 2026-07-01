import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Laptop } from "./Laptop";
import { CameraRig } from "./CameraRig";
import { useVideoScreenTexture } from "../hooks/useVideoScreenTexture";

const MAX_HINGE_DEG = 110;

/** Drives lid-open ref + screen texture + screen light every frame from scroll progress. */
function SceneDriver({ progressRef, lidOpenRadRef, screenTex }) {
  const lightRef = useRef();

  useFrame(() => {
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    const deg = p * MAX_HINGE_DEG;
    lidOpenRadRef.current = THREE.MathUtils.degToRad(deg);
    screenTex.update(p, deg / MAX_HINGE_DEG);
    if (lightRef.current) {
      lightRef.current.intensity = THREE.MathUtils.lerp(0, 1.4, deg / MAX_HINGE_DEG);
    }
  });

  return <pointLight ref={lightRef} position={[0, 0.75, -0.2]} distance={2.2} color="#bcd88a" intensity={0} />;
}

export function Scene({ progressRef }) {
  const screenTex = useVideoScreenTexture();
  const lidOpenRadRef = useRef(0);

  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ fov: 32, position: [0.5, 0.55, 2.6], near: 0.05, far: 30 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#0a0b0c"]} />
      <fog attach="fog" args={["#0a0b0c", 3.5, 9]} />

      <ambientLight intensity={0.12} color="#4a5240" />
      <directionalLight
        position={[2.2, 3, 1.5]}
        intensity={0.35}
        color="#cfd6c2"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      <CameraRig progressRef={progressRef} />
      <SceneDriver progressRef={progressRef} lidOpenRadRef={lidOpenRadRef} screenTex={screenTex} />
      <Laptop lidOpenRadRef={lidOpenRadRef} screenTexture={screenTex.texture} />

      <ContactShadows position={[0, -0.32, 0]} opacity={0.5} scale={6} blur={2.4} far={2} color="#000000" />
      <Environment preset="warehouse" environmentIntensity={0.25} />
    </Canvas>
  );
}
