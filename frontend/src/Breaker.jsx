import React, { useEffect } from "react";
import { useGLTF } from "@react-three/drei";

export default function Breaker({ status, position }) {
  const { scene } = useGLTF("/models/breaker.glb");

  useEffect(() => {
    scene.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        obj.material.color.set(status === "alert" ? "red" : "green");
        obj.material.needsUpdate = true;
      }
    });
  }, [scene, status]);

  return <primitive object={scene} position={position} scale={0.5} />;
}