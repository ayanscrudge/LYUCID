import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * TEMPORARY placeholder — renders while /public/models/laptop.glb is
 * missing so the scroll/hinge/video system is demonstrable immediately.
 * The moment a real GLB is dropped in and loads successfully, Laptop.jsx
 * stops rendering this and uses the real model + a real hinge joint instead.
 */
export function PlaceholderLaptop({ lidOpenRadRef, screenTexture }) {
  const lidRef = useRef();
  const screenMatRef = useRef();
  const [diffuse, setDiffuse] = useState(null);

  // Loaded manually (not via Suspense's useLoader) since this component is
  // itself used as a Suspense/ErrorBoundary fallback — it must never suspend.
  useEffect(() => {
    let cancelled = false;
    new THREE.TextureLoader().load(
      "/textures/classic_laptop_diff_4k.jpg",
      (tex) => {
        if (cancelled) return;
        tex.colorSpace = THREE.SRGBColorSpace;
        setDiffuse(tex);
      },
      undefined,
      () => {
        /* texture missing — plain dark material is used instead */
      }
    );
    return () => {
      cancelled = true;
    };
  }, []);

  useFrame(() => {
    const openRad = lidOpenRadRef.current;
    if (lidRef.current) lidRef.current.rotation.x = -openRad;
    if (screenMatRef.current) {
      const openFraction = openRad / THREE.MathUtils.degToRad(110);
      screenMatRef.current.emissiveIntensity = THREE.MathUtils.clamp(openFraction * 3, 0, 1.1);
    }
  });

  const bodyMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: diffuse ? "#ffffff" : "#3a3d3f",
        map: diffuse || null,
        metalness: 0.6,
        roughness: 0.35,
      }),
    [diffuse]
  );

  const screenMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: screenTexture,
        emissive: new THREE.Color("#ffffff"),
        emissiveMap: screenTexture,
        emissiveIntensity: 0,
        toneMapped: false,
      }),
    [screenTexture]
  );

  useEffect(() => {
    screenMatRef.current = screenMat;
  }, [screenMat]);

  return (
    <group position={[0, -0.02, 0]} name="placeholder-laptop">
      {/* base */}
      <mesh position={[0, 0, 0]} material={bodyMat} castShadow receiveShadow>
        <boxGeometry args={[1.6, 0.05, 1.05]} />
      </mesh>
      {/* keyboard deck detail */}
      <mesh position={[0, 0.027, -0.05]} receiveShadow>
        <boxGeometry args={[1.4, 0.002, 0.75]} />
        <meshStandardMaterial color="#111315" roughness={0.8} />
      </mesh>

      {/* lid pivots at the back edge (hinge) */}
      <group ref={lidRef} position={[0, 0.02, -0.5]} name="lid-pivot">
        <mesh position={[0, 0.5, -0.015]} castShadow material={bodyMat}>
          <boxGeometry args={[1.6, 1.0, 0.04]} />
        </mesh>
        {/* screen face, slightly inset, video texture applied */}
        <mesh position={[0, 0.5, 0.007]} name="screen-mesh">
          <planeGeometry args={[1.44, 0.86]} />
          <primitive object={screenMat} attach="material" />
        </mesh>
      </group>
    </group>
  );
}
