import { useEffect, useMemo, useRef, useState } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  MODEL_PATH,
  NODE_NAMES,
  COMPUTE_HINGE_FROM_BOUNDS,
} from "../config/modelConfig";

function matches(name, patterns) {
  const n = name.toLowerCase();
  return patterns.some((p) => n.includes(p));
}

/** Finds the first descendant whose name matches any of the given patterns. */
function findNode(root, patterns) {
  let found = null;
  root.traverse((obj) => {
    if (found) return;
    if (obj.name && matches(obj.name, patterns)) found = obj;
  });
  return found;
}

export function RealLaptop({ lidOpenRadRef, screenTexture }) {
  const { scene } = useGLTF(MODEL_PATH);
  const lidPivotRef = useRef();
  const [rig, setRig] = useState(null); // { hasHinge, screenMesh }

  const cloned = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    // eslint-disable-next-line no-console
    console.groupCollapsed("[Laptop] loaded GLB node hierarchy — use these names in src/config/modelConfig.js");
    cloned.traverse((o) => console.log(o.type, o.name));
    console.groupEnd();

    const lidNode = findNode(cloned, NODE_NAMES.lid);
    const screenNode = findNode(cloned, NODE_NAMES.screen);

    if (lidNode) {
      if (COMPUTE_HINGE_FROM_BOUNDS) {
        // Reparent the lid under a pivot placed at the mesh's back-bottom
        // edge (assumed hinge line) so rotating the pivot swings the lid
        // open realistically even if the artist didn't pre-rig a hinge.
        const box = new THREE.Box3().setFromObject(lidNode);
        const size = new THREE.Vector3();
        box.getSize(size);
        const parent = lidNode.parent;
        const worldPos = new THREE.Vector3();
        lidNode.getWorldPosition(worldPos);

        const pivot = new THREE.Group();
        pivot.name = "hinge-pivot";
        // hinge assumed at the back edge (min Z) of the lid's bounding box
        pivot.position.set(worldPos.x, box.min.y, box.min.z);
        parent.add(pivot);

        parent.remove(lidNode);
        pivot.add(lidNode);
        lidNode.position.sub(pivot.position);

        lidPivotRef.current = pivot;
      } else {
        lidPivotRef.current = lidNode;
      }
    } else {
      console.warn(
        "[Laptop] No lid mesh matched NODE_NAMES.lid — this model likely has no separate lid object. " +
          "Falling back to static-laptop mode: the screen still powers on and the camera reveals it, " +
          "but there is no physical hinge rotation. Separate the lid mesh in Blender for a real hinge."
      );
    }

    if (!screenNode) {
      console.warn(
        "[Laptop] No screen mesh matched NODE_NAMES.screen — the video cannot be applied to a specific " +
          "face. Update NODE_NAMES.screen in modelConfig.js to match your model's actual mesh name."
      );
    }

    setRig({ hasHinge: !!lidNode, screenMesh: screenNode || null });
  }, [cloned]);

  // apply video texture material to the screen mesh once found
  useEffect(() => {
    if (!rig?.screenMesh) return;
    const mesh = rig.screenMesh;
    mesh.material = new THREE.MeshStandardMaterial({
      map: screenTexture,
      emissive: new THREE.Color("#ffffff"),
      emissiveMap: screenTexture,
      emissiveIntensity: 0,
      toneMapped: false,
    });
  }, [rig, screenTexture]);

  useFrame(() => {
    const openRad = lidOpenRadRef.current;
    if (rig?.hasHinge && lidPivotRef.current) {
      // negative X so opening reads as rotating the top away/up from the base
      lidPivotRef.current.rotation.x = -openRad;
    }
    if (rig?.screenMesh?.material) {
      const openFraction = openRad / THREE.MathUtils.degToRad(110);
      rig.screenMesh.material.emissiveIntensity = THREE.MathUtils.clamp(openFraction * 3, 0, 1.1);
    }
  });

  return <primitive object={cloned} name="real-laptop" />;
}

useGLTF.preload(MODEL_PATH);
