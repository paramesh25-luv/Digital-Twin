import React, { useEffect } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export default function Transformer({ status, position }) {
  const { scene } = useGLTF("/models/transformer.glb");

  useEffect(() => {
    scene.traverse((obj) => {
      if (obj.isMesh) {
        // Replace with a fresh simple material
        obj.material = new THREE.MeshStandardMaterial({
          color: status === "alert" ? "red" : "green",
          metalness: 0.2,
          roughness: 0.4,
        });
      }
    });
  }, [scene, status]);

  return <primitive object={scene} position={position} scale={0.5} />;
}
